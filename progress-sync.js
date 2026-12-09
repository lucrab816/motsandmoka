(() => {
  const projectUrl = "https://clvzynpzrmfbszqqgwmn.supabase.co";
  const siteUrl = "https://lucrab816.github.io/motsandmoka/";
  const publishableKey = "sb_publishable_pX5aqU9jJzhoAzctGGkhcA_EFQ-oQ0y";
  if (!projectUrl || !publishableKey) return;

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.textContent = "同步";
  launcher.disabled = true;
  settings.after(launcher);

  const dialog = document.createElement("dialog");
  const notice = document.querySelector("#sync-notice");
  const createAccount = document.querySelector("#sync-create");
  dialog.className = "sync-dialog";
  dialog.innerHTML = `
    <h2>同步学习进度</h2>
    <p role="status" id="sync-status"></p>
    <form id="sync-login" class="plan">
      <label class="field">邮箱<input name="email" type="email" autocomplete="username" required></label>
      <label class="field">密码<input name="password" type="password" autocomplete="current-password" required></label>
      <p class="muted">登录后会合并此浏览器已有的学习记录。</p>
      <button class="primary wide">登录并同步</button>
    </form>
    <form id="sync-register" class="plan" hidden>
      <label class="field">邮箱<input name="email" type="email" autocomplete="username" required></label>
      <label class="field">密码<input name="password" type="password" autocomplete="new-password" minlength="6" required></label>
      <p class="muted">注册后请查收确认邮件，再回来登录。</p>
      <button class="primary wide">创建账号</button>
      <button type="button" class="wide" id="sync-show-login">已有账号，去登录</button>
    </form>
    <div id="sync-actions" hidden>
      <button type="button" class="primary wide" id="sync-now">立即同步</button>
      <button type="button" class="wide" id="sync-logout">退出登录</button>
    </div>
    <form method="dialog"><button class="wide">关闭</button></form>`;
  dialog.setAttribute("aria-label", "同步学习进度");
  document.body.append(dialog);

  const status = dialog.querySelector("#sync-status");
  const login = dialog.querySelector("#sync-login");
  const register = dialog.querySelector("#sync-register");
  const actions = dialog.querySelector("#sync-actions");
  let client;
  let account = null;
  let working = false;
  let pending = false;
  let timer;

  function introducedDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return Date.UTC(year, month, day);
  }

  function reviewTime(entry) {
    if (Number.isFinite(entry.reviewedAt)) return entry.reviewedAt;
    const date = new Date(entry.due);
    date.setDate(date.getDate() - intervals[entry.step]);
    return date.getTime();
  }

  function mergeProgress(local, remote = {}) {
    const history = new Map(Object.entries(remote.history ?? {}));
    for (const [id, entry] of Object.entries(local.history ?? {})) {
      const other = history.get(id);
      if (!other) {
        history.set(id, entry);
        continue;
      }
      const latest = reviewTime(entry) > reviewTime(other) ? entry : other;
      const introduced = introducedDate(entry.introduced) < introducedDate(other.introduced)
        ? entry.introduced : other.introduced;
      history.set(id, { ...latest, introduced });
    }
    const custom = new Map((remote.custom ?? []).map(card => [card.id, card]));
    for (const card of local.custom ?? []) custom.set(card.id, card);
    const plan = !remote.plan?.setupComplete || (local.plan?.planUpdatedAt ?? 0) > (remote.plan.planUpdatedAt ?? 0)
      ? local.plan : remote.plan;
    return { history: Object.fromEntries(history), custom: [...custom.values()], plan };
  }

  function currentProgress() {
    const { history, custom, language, levels: selectedLevels, dailyGoal, setupComplete, planUpdatedAt } = state;
    return { history, custom, plan: { language, levels: selectedLevels, dailyGoal, setupComplete, planUpdatedAt: planUpdatedAt ?? 0 } };
  }

  function stableJson(value) {
    return JSON.stringify(value, (key, item) => item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]]))
      : item);
  }

  function installProgress(progress) {
    state = { ...state, ...progress.plan, history: progress.history, custom: progress.custom };
  }

  function switchAccount(user) {
    const id = user?.id ?? null;
    if (id === account) return;
    account = id;
    const guest = activeStorageKey === storageKey ? currentProgress() : null;
    activeStorageKey = id ? storageKey + "-account-" + id : storageKey;
    try {
      state = { ...structuredClone(defaults), ...JSON.parse(localStorage.getItem(activeStorageKey)) };
      if (id && guest) {
        installProgress(mergeProgress(currentProgress(), guest));
        localStorage.setItem(activeStorageKey, JSON.stringify(state));
        localStorage.setItem(storageKey, JSON.stringify({ ...guest.plan, history: {}, custom: [] }));
      }
    } catch {
      storageError = true;
      if (id && guest) installProgress(mergeProgress(currentProgress(), guest));
    }
    study = null;
    session = null;
    render();
    login.hidden = Boolean(id);
    register.hidden = true;
    notice.hidden = Boolean(id);
    actions.hidden = !id;
    status.textContent = id ? "正在同步…" : "";
    if (id) schedule();
  }

  async function synchronize() {
    if (!account || working) return;
    working = true;
    pending = false;
    const id = account;
    status.textContent = "正在同步…";
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { data: row, error } = await client.from("study_progress")
          .select("revision,progress").eq("user_id", id).maybeSingle();
        if (error) throw error;
        if (account !== id) return;
        const snapshot = currentProgress();
        const progress = mergeProgress(snapshot, row?.progress);
        if (!row) {
          const { error: insertError } = await client.from("study_progress").insert({ user_id: id, progress });
          if (insertError?.code === "23505") continue;
          if (insertError) throw insertError;
        } else if (stableJson(progress) !== stableJson(row.progress)) {
          const { data: updated, error: updateError } = await client.from("study_progress")
            .update({ progress, revision: row.revision + 1 }).eq("user_id", id)
            .eq("revision", row.revision).select("revision").maybeSingle();
          if (updateError) throw updateError;
          if (!updated) continue;
        }
        if (account !== id) return;
        const merged = mergeProgress(currentProgress(), progress);
        if (stableJson(currentProgress()) !== stableJson(merged)) {
          installProgress(merged);
          try {
            localStorage.setItem(activeStorageKey, JSON.stringify(state));
          } catch {
            storageError = true;
          }
          if (!study && !session && !editingPlan) render();
        }
        status.textContent = "已同步";
        return;
      }
      status.textContent = "另一台设备正在更新，稍后再同步。";
      pending = true;
    } catch {
      if (account === id) status.textContent = storageError ? "同步失败，请保留当前页面后重试。" : "同步暂时失败，学习记录已保留在此设备。";
    } finally {
      working = false;
      if (pending) schedule();
    }
  }

  function schedule() {
    if (!account) return;
    pending = true;
    if (working) return;
    clearTimeout(timer);
    timer = setTimeout(synchronize, 900);
  }

  globalThis.scheduleProgressSync = schedule;
  launcher.addEventListener("click", () => {
    login.hidden = !client || Boolean(account);
    register.hidden = true;
    dialog.showModal();
    schedule();
  });
  createAccount.addEventListener("click", () => {
    status.textContent = "";
    login.hidden = true;
    register.hidden = false;
    dialog.showModal();
  });
  dialog.querySelector("#sync-show-login").addEventListener("click", () => {
    register.hidden = true;
    login.hidden = false;
    login.querySelector("input").focus();
  });
  dialog.querySelector("#sync-now").addEventListener("click", schedule);
  dialog.querySelector("#sync-logout").addEventListener("click", async () => {
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) status.textContent = "暂时无法退出，请重试。";
  });
  login.addEventListener("submit", async event => {
    event.preventDefault();
    const button = login.querySelector("button");
    button.disabled = true;
    const data = new FormData(login);
    status.textContent = "正在登录…";
    try {
      const { error } = await client.auth.signInWithPassword({ email: data.get("email"), password: data.get("password") });
      if (error) throw error;
      login.reset();
    } catch {
      status.textContent = "登录失败，请检查邮箱、密码和网络。";
    } finally {
      button.disabled = false;
    }
  });
  register.addEventListener("submit", async event => {
    event.preventDefault();
    const button = register.querySelector("button");
    const data = new FormData(register);
    const email = data.get("email");
    button.disabled = true;
    status.textContent = "正在创建账号…";
    try {
      const { data: result, error } = await client.auth.signUp({
        email,
        password: data.get("password"),
        options: { emailRedirectTo: siteUrl }
      });
      if (error) {
        status.textContent = {
          email_address_not_authorized: "当前验证邮件只支持项目团队邮箱，请换一个邮箱。",
          over_email_send_rate_limit: "验证邮件发送过于频繁，请稍后再试。",
          weak_password: "密码不符合要求，请换一个更强的密码。"
        }[error.code] ?? "暂时无法创建账号，请检查邮箱和网络后重试。";
        return;
      }
      register.reset();
      if (!result.session && !account) {
        register.hidden = true;
        login.hidden = false;
        login.elements.email.value = email;
        status.textContent = "请查收确认邮件并验证邮箱，然后回来登录。如果已有账号，可以直接登录。";
      }
    } catch {
      status.textContent = "暂时无法连接注册服务，请稍后再试。";
    } finally {
      button.disabled = false;
    }
  });

  window.addEventListener("online", schedule);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) schedule();
  });
  setInterval(() => {
    if (!document.hidden) schedule();
  }, 45000);

  const sdk = document.createElement("script");
  sdk.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.90.1";
  sdk.onload = () => {
    client = globalThis.supabase.createClient(projectUrl, publishableKey, {
      auth: { detectSessionInUrl: false }
    });
    client.auth.onAuthStateChange((event, session) => {
      setTimeout(() => switchAccount(session?.user));
    });
    launcher.disabled = false;
    createAccount.disabled = false;
    notice.hidden = Boolean(account);
  };
  sdk.onerror = () => {
    launcher.disabled = false;
    login.hidden = true;
    status.textContent = "无法加载同步服务，学习仍可继续。刷新页面后可重试。";
  };
  document.head.append(sdk);
})();
