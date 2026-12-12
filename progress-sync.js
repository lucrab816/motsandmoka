(() => {
  const projectUrl = "https://clvzynpzrmfbszqqgwmn.supabase.co";
  const siteUrl = "https://lucrab816.github.io/motsandmoka/";
  const publishableKey = "sb_publishable_pX5aqU9jJzhoAzctGGkhcA_EFQ-oQ0y";
  if (!projectUrl || !publishableKey) return;

  const launcher = document.querySelector("#sync-open");
  const dialog = document.createElement("dialog");
  const notice = document.querySelector("#sync-notice");
  const createAccount = document.querySelector("#sync-create");
  dialog.className = "app-dialog";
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
  let synchronization = null;
  let pending = false;
  let openingAccount = false;
  let signedOutStatus = "";
  let timer;

  function mergeProgress(local, remote = {}) {
    const history = mergeStudyHistory(local.history ?? {}, remote.history);
    const classroomProgress = mergeClassroomProgress(local.classroomProgress, remote.classroomProgress);
    const custom = new Map((remote.custom ?? []).map(card => [card.id, card]));
    for (const card of local.custom ?? []) custom.set(card.id, card);
    const useRemotePlan = remote.plan?.setupComplete && (!local.plan?.setupComplete ||
      (remote.plan.planUpdatedAt ?? 0) >= (local.plan.planUpdatedAt ?? 0));
    const plan = useRemotePlan ? remote.plan : local.plan;
    return { history, classroomProgress, custom: [...custom.values()], plan };
  }

  function currentProgress() {
    const { history, classroomProgress, custom, language, levels: selectedLevels, dailyGoal, setupComplete, planUpdatedAt } = state;
    return { history, classroomProgress, custom, plan: { language, levels: selectedLevels, dailyGoal, setupComplete, planUpdatedAt: planUpdatedAt ?? 0 } };
  }

  function stableJson(value) {
    return JSON.stringify(value, (key, item) => item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]]))
      : item);
  }

  function installProgress(progress) {
    const previousScope = learningScope();
    state = restoreStudyState({ ...state, ...progress.plan, history: progress.history, classroomProgress: progress.classroomProgress, custom: progress.custom });
    if (learningScope() !== previousScope) resetLearningView();
  }

  function switchAccount(user) {
    const id = user?.id ?? null;
    if (id === account) return;
    pauseLearningUnit();
    account = id;
    const guest = activeStorageKey === storageKey ? currentProgress() : null;
    activeStorageKey = id ? storageKey + "-account-" + id : storageKey;
    try {
      state = restoreStudyState(JSON.parse(localStorage.getItem(activeStorageKey)));
      if (id && guest) {
        installProgress(mergeProgress(currentProgress(), guest));
        if (persistStudyState()) {
          const guestState = JSON.parse(localStorage.getItem(storageKey)) ?? {};
          localStorage.setItem(storageKey, JSON.stringify({
            ...guest.plan, history: {}, custom: guestState.custom ?? [],
            meaningLocale: guestState.meaningLocale, learningSessions: guestState.learningSessions,
            learningPending: guestState.learningPending
          }));
        }
      }
    } catch {
      storageError = true;
      if (id && guest) installProgress(mergeProgress(currentProgress(), guest));
    }
    openingAccount = Boolean(id);
    accountPlanStatus = id && !state.setupComplete ? "正在恢复学习计划…" : "";
    editingPlan = false;
    page = "today";
    verbQuery = "";
    returnWord = null;
    study = null;
    session = null;
    render();
    window.scrollTo(0, 0);
    login.hidden = Boolean(id);
    register.hidden = true;
    notice.hidden = Boolean(id);
    actions.hidden = !id;
    status.textContent = id ? "正在同步…" : signedOutStatus;
    signedOutStatus = "";
    if (id) schedule();
  }

  async function syncProgress() {
    pending = false;
    const id = account;
    status.textContent = "正在同步…";
    if (accountPlanStatus && accountPlanStatus !== "正在恢复学习计划…") {
      accountPlanStatus = "正在恢复学习计划…";
      render();
    }
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { data: row, error } = await client.from("study_progress")
          .select("revision,progress").eq("user_id", id).maybeSingle();
        if (error) throw error;
        if (account !== id) return false;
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
        if (account !== id) return false;
        const merged = mergeProgress(currentProgress(), progress);
        const progressChanged = stableJson(currentProgress()) !== stableJson(merged);
        if (progressChanged) {
          installProgress(merged);
          persistStudyState();
        }
        accountPlanStatus = "";
        if ((openingAccount || progressChanged) && !study && !session && !editingPlan) render();
        if (openingAccount && dialog.open) dialog.close();
        openingAccount = false;
        status.textContent = "已同步";
        return true;
      }
      status.textContent = "另一台设备正在更新，稍后再同步。";
      pending = true;
    } catch {
      if (account === id) {
        status.textContent = storageError ? "同步失败，请保留当前页面后重试。" : "同步暂时失败，学习记录已保留在此设备。";
        if (accountPlanStatus) {
          accountPlanStatus = "暂时无法恢复学习计划。请打开「设置 → 同步」重试。";
          render();
        }
      }
    }
    return false;
  }

  function synchronize() {
    if (!account) return Promise.resolve(false);
    if (synchronization) return synchronization;
    clearTimeout(timer);
    synchronization = syncProgress().finally(() => {
      synchronization = null;
      if (pending) schedule();
    });
    return synchronization;
  }

  function schedule() {
    if (!account) return;
    pending = true;
    if (synchronization) return;
    clearTimeout(timer);
    timer = setTimeout(synchronize, 900);
  }

  globalThis.scheduleProgressSync = schedule;
  launcher.addEventListener("click", () => {
    login.hidden = !client || Boolean(account);
    register.hidden = true;
    settingsDialog.close();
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
  const logout = dialog.querySelector("#sync-logout");
  logout.addEventListener("click", async () => {
    const id = account;
    if (!id) return;
    logout.disabled = true;
    try {
      const savedLocally = persistStudyState();
      await synchronization;
      if (account !== id) return;
      const synced = await synchronize();
      if (account !== id) return;
      if (!synced && !savedLocally) {
        status.textContent = "暂时无法保存进度，请保留当前页面并重试。";
        return;
      }
      if (!synced) signedOutStatus = "尚未上传的记录已保存在此浏览器，下次登录会继续同步。";
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) throw error;
    } catch {
      signedOutStatus = "";
      status.textContent = "暂时无法退出，请重试。";
    } finally {
      logout.disabled = false;
    }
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
  function syncUnavailable() {
    client = undefined;
    checkingAccount = false;
    launcher.disabled = false;
    login.hidden = true;
    status.textContent = "无法加载同步服务，学习仍可继续。刷新页面后可重试。";
    render();
  }
  sdk.onload = () => {
    try {
      client = globalThis.supabase.createClient(projectUrl, publishableKey, {
        auth: { detectSessionInUrl: false }
      });
      client.auth.onAuthStateChange((event, session) => {
        setTimeout(() => {
          const user = session?.user ?? null;
          const finishedChecking = checkingAccount;
          checkingAccount = false;
          switchAccount(user);
          if (finishedChecking && !user) render();
          launcher.disabled = false;
          createAccount.disabled = false;
          notice.hidden = Boolean(account);
        });
      });
    } catch {
      syncUnavailable();
    }
  };
  sdk.onerror = syncUnavailable;
  document.head.append(sdk);
})();
