(() => {
  const projectUrl = "https://clvzynpzrmfbszqqgwmn.supabase.co";
  const legacySiteUrl = "https://lucrab816.github.io/motsandmoka/";
  const cloudflareSiteUrl = "https://motsandmoka.pages.dev/";
  const production = [cloudflareSiteUrl, legacySiteUrl].map(url => new URL(url)).find(url =>
    location.origin === url.origin && [url.pathname, url.pathname + "index.html"].includes(location.pathname));
  const siteUrl = production?.href ?? cloudflareSiteUrl;
  const publishableKey = "sb_publishable_pX5aqU9jJzhoAzctGGkhcA_EFQ-oQ0y";
  if (!projectUrl || !publishableKey) return;

  // This is the only destination allowed to send real reset emails. The
  // private review site exercises the UI without contacting Auth for resets.
  const productionReset = Boolean(production);
  const authPreview = !productionReset && document.documentElement.hasAttribute("data-moka-auth-preview");
  const resetRedirect = new URL("?reset-password=1", siteUrl).href;
  const incoming = new URL(location.href);
  const recoveryLink = incoming.searchParams.get("reset-password") === "1";
  const fragment = new URLSearchParams(incoming.hash.slice(1));
  let recoveryToken = productionReset && recoveryLink ? fragment.get("token_hash") : null;
  if (!/^[A-Za-z0-9_-]{20,256}$/.test(recoveryToken ?? "")) recoveryToken = null;
  if (recoveryLink || fragment.has("token_hash")) {
    incoming.searchParams.delete("reset-password");
    incoming.hash = "";
    history.replaceState(history.state, "", incoming);
  }

  const launcher = document.querySelector("#sync-open");
  const dialog = document.createElement("dialog");
  const notice = document.querySelector("#sync-notice");
  const createAccount = document.querySelector("#sync-create");
  dialog.className = "app-dialog";
  dialog.innerHTML = `
    <h2 id="sync-title" tabindex="-1">同步学习进度</h2>
    <p role="status" id="sync-status"></p>
    <form id="sync-login" class="plan">
      <label class="field">邮箱<input name="email" type="email" autocomplete="username" required></label>
      <label class="field">密码<input name="password" type="password" autocomplete="current-password" required></label>
      <p class="muted">登录后会合并此浏览器已有的学习记录。</p>
      <button class="primary wide">登录并同步</button>
      <button type="button" class="wide" id="sync-forgot">忘记密码？</button>
    </form>
    <form id="sync-register" class="plan" hidden>
      <label class="field">邮箱<input name="email" type="email" autocomplete="username" required></label>
      <label class="field">密码<input name="password" type="password" autocomplete="new-password" minlength="6" required></label>
      <p class="muted">注册后请查收确认邮件，再回来登录。</p>
      <button class="primary wide">创建账号</button>
      <button type="button" class="wide" id="sync-show-login">已有账号，去登录</button>
    </form>
    <form id="sync-reset-request" class="plan" hidden>
      <p class="muted" id="sync-reset-intro">输入账户邮箱，我们会发送重置密码的链接。</p>
      <label class="field">邮箱<input name="email" type="email" autocomplete="username" required></label>
      <button class="primary wide" type="submit">发送重置链接</button>
      <button class="wide" type="button" data-sync-reset-back>返回登录</button>
    </form>
    <div id="sync-reset-confirm" hidden>
      <button class="primary wide" type="button" id="sync-reset-verify">继续重置密码</button>
      <button class="wide" type="button" id="sync-reset-new" hidden>重新获取重置链接</button>
      <button class="wide" type="button" data-sync-reset-back>返回登录</button>
    </div>
    <form id="sync-reset-change" class="plan" hidden>
      <label class="field">新密码<input name="newPassword" type="password" autocomplete="new-password" minlength="8" required></label>
      <label class="field">确认新密码<input name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required></label>
      <p class="muted">请使用至少 8 个字符。</p>
      <button class="primary wide" type="submit">保存新密码</button>
      <button class="wide" type="button" data-sync-reset-back>返回登录</button>
    </form>
    <div id="sync-actions" hidden>
      <button type="button" class="primary wide" id="sync-now">立即同步</button>
      <button type="button" class="wide" id="sync-logout">退出登录</button>
    </div>
    <form method="dialog"><button class="wide" id="sync-close">关闭</button></form>`;
  dialog.setAttribute("aria-labelledby", "sync-title");
  document.body.append(dialog);

  const status = dialog.querySelector("#sync-status");
  const login = dialog.querySelector("#sync-login");
  const register = dialog.querySelector("#sync-register");
  const actions = dialog.querySelector("#sync-actions");
  const title = dialog.querySelector("#sync-title");
  const resetRequest = dialog.querySelector("#sync-reset-request");
  const resetIntro = dialog.querySelector("#sync-reset-intro");
  const resetConfirm = dialog.querySelector("#sync-reset-confirm");
  const resetChange = dialog.querySelector("#sync-reset-change");
  const verifyReset = dialog.querySelector("#sync-reset-verify");
  const newReset = dialog.querySelector("#sync-reset-new");
  const closeButton = dialog.querySelector("#sync-close");
  const backButtons = [...dialog.querySelectorAll("[data-sync-reset-back]")];
  const sendReset = resetRequest.querySelector('[type="submit"]');
  const saveReset = resetChange.querySelector('[type="submit"]');
  let client;
  let recoveryClient;
  let resetView = "";
  let resetPending = false;
  let recoveryVerified = false;
  let latestNormalUser = null;
  let normalAccountKnown = false;
  let account = null;
  let synchronization = null;
  let pending = false;
  let openingAccount = false;
  let signedOutStatus = "";
  let timer;

  function showReset(view, message = "") {
    resetView = view;
    title.textContent = view === "request" ? "忘记密码" : "重置密码";
    login.hidden = register.hidden = actions.hidden = true;
    resetRequest.hidden = view !== "request";
    resetConfirm.hidden = view !== "confirm";
    resetChange.hidden = view !== "change";
    verifyReset.hidden = view !== "confirm" || (!recoveryToken && productionReset);
    newReset.hidden = view !== "confirm" || !verifyReset.hidden;
    verifyReset.disabled = productionReset && !client;
    status.textContent = message;
    if (!dialog.open) dialog.showModal();
    title.focus();
  }

  function setResetPending(value, button) {
    resetPending = value;
    button.disabled = value;
    closeButton.disabled = value;
    for (const back of backButtons) back.disabled = value;
  }

  function clearRecovery() {
    recoveryToken = null;
    recoveryVerified = false;
    const recovery = recoveryClient;
    recoveryClient = undefined;
    resetChange.reset();
    if (recovery) void recovery.auth.signOut({ scope: "local" }).catch(() => {});
  }

  function applyNormalAccount() {
    if (!normalAccountKnown || resetView) return;
    const finishedChecking = checkingAccount;
    checkingAccount = false;
    switchAccount(latestNormalUser);
    if (finishedChecking && !latestNormalUser) render();
    notice.hidden = Boolean(account);
  }

  function leaveReset(message = "") {
    clearRecovery();
    resetView = "";
    title.textContent = "同步学习进度";
    resetRequest.hidden = resetConfirm.hidden = resetChange.hidden = register.hidden = true;
    resetRequest.reset();
    applyNormalAccount();
    login.hidden = (!client && !authPreview) || Boolean(account);
    actions.hidden = !account;
    status.textContent = message;
    if (dialog.open) {
      if (login.hidden) title.focus();
      else login.elements.email.focus();
    }
  }

  function requestReset(email = "") {
    clearRecovery();
    resetRequest.elements.email.value = email;
    resetIntro.textContent = productionReset ? "输入账户邮箱，我们会发送重置密码的链接。" :
      "这是安装与密码重置测试版。不会发送邮件，也不会修改真实密码。";
    sendReset.textContent = productionReset ? "发送重置链接" : "模拟发送重置邮件";
    showReset("request");
    resetRequest.elements.email.focus();
  }

  dialog.querySelector("#sync-forgot").addEventListener("click", () => requestReset(login.elements.email.value));
  for (const back of backButtons) back.addEventListener("click", () => leaveReset());
  newReset.addEventListener("click", () => requestReset());
  dialog.addEventListener("cancel", event => { if (resetPending) event.preventDefault(); });
  dialog.addEventListener("close", () => { if (!dialog.open && resetView) leaveReset(); });

  resetRequest.addEventListener("submit", async event => {
    event.preventDefault();
    if (resetView !== "request" || resetPending) return;
    const email = resetRequest.elements.email.value.trim();
    if (!email) return;
    if (!productionReset) {
      showReset("confirm", "模拟邮件已就绪。点击继续，体验从邮件打开的密码重置页面。");
      return;
    }
    if (!client) {
      status.textContent = "暂时无法连接，请稍后重试。";
      return;
    }
    setResetPending(true, sendReset);
    status.textContent = "正在请求重置链接…";
    try {
      // The exact same acknowledgement is shown for existing and unknown
      // accounts, including provider errors that might disclose membership.
      await client.auth.resetPasswordForEmail(email, { redirectTo: resetRedirect });
      status.textContent = "如果此邮箱注册过，你将收到重置邮件。没看到时请检查垃圾邮件或稍后重试。";
    } catch {
      status.textContent = "如果此邮箱注册过，你将收到重置邮件。没看到时请检查垃圾邮件或稍后重试。";
    } finally {
      setResetPending(false, sendReset);
    }
  });

  verifyReset.addEventListener("click", async () => {
    if (resetView !== "confirm" || resetPending || verifyReset.disabled) return;
    if (!productionReset) {
      recoveryVerified = true;
      showReset("change", "这是模拟重置，请使用测试密码。");
      return;
    }
    if (!recoveryToken || !recoveryLink || !client) return;
    setResetPending(true, verifyReset);
    status.textContent = "正在核验重置链接…";
    try {
      // Use the server's one-time recovery-specific verifier, not a query
      // marker, a regular sign-in event, or an already active account.
      recoveryClient ??= globalThis.supabase.createClient(projectUrl, publishableKey, {
        auth: { storageKey: "moka-password-recovery", persistSession: false,
          autoRefreshToken: false, detectSessionInUrl: false }
      });
      const { data, error } = await recoveryClient.auth.verifyOtp({
        token_hash: recoveryToken, type: "recovery"
      });
      if (error?.name === "AuthRetryableFetchError" || error?.status >= 500) {
        status.textContent = "暂时无法连接，请稍后重试。";
        return;
      }
      if (error || !data?.session || !data?.user) {
        clearRecovery();
        showReset("confirm", "重置链接已过期、已使用或无效。请重新获取。");
        return;
      }
      recoveryToken = null;
      recoveryVerified = true;
      showReset("change");
    } catch {
      status.textContent = "暂时无法连接，请稍后重试。";
    } finally {
      setResetPending(false, verifyReset);
    }
  });

  resetChange.addEventListener("submit", async event => {
    event.preventDefault();
    if (resetView !== "change" || resetPending || !recoveryVerified) return;
    const password = resetChange.elements.newPassword.value;
    if (password.length < 8) {
      status.textContent = "请使用至少 8 个字符。";
      return;
    }
    if (password !== resetChange.elements.confirmPassword.value) {
      status.textContent = "两次输入的密码不一致。";
      resetChange.elements.confirmPassword.focus();
      return;
    }
    if (!productionReset) {
      leaveReset("模拟重置成功，真实密码没有变化。");
      return;
    }
    if (!recoveryClient) return;
    setResetPending(true, saveReset);
    status.textContent = "正在保存新密码…";
    try {
      const { error } = await recoveryClient.auth.updateUser({ password });
      if (error) {
        if (error.name === "AuthSessionMissingError" || error.status === 401 ||
            ["session_expired", "session_not_found", "bad_jwt"].includes(error.code)) {
          clearRecovery();
          showReset("confirm", "重置链接已过期、已使用或无效。请重新获取。");
        } else {
          status.textContent = {
            same_password: "新密码不能与旧密码相同。",
            weak_password: "密码不符合要求，请换一个更强的密码。"
          }[error.code] ?? "暂时无法保存新密码，请重试。";
        }
        return;
      }
      leaveReset(latestNormalUser ? "密码已重置。下次登录请使用新密码。" : "密码已重置，请用新密码登录。");
    } catch {
      status.textContent = "暂时无法保存新密码，请重试。";
    } finally {
      setResetPending(false, saveReset);
    }
  });

  if (recoveryLink) {
    showReset("confirm", recoveryToken ? "点击继续，验证邮件中的一次性链接。" :
      productionReset ? "重置链接已过期、已使用或无效。请重新获取。" :
      "这是密码重置测试版。点击继续，体验模拟流程。");
  }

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
        if ((openingAccount || progressChanged) && !learningOpen && !session && !editingPlan) render();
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
    if (resetView) leaveReset();
    login.hidden = (!client && !authPreview) || Boolean(account);
    register.hidden = true;
    settingsDialog.close();
    if (!dialog.open) dialog.showModal();
    schedule();
  });
  createAccount.addEventListener("click", () => {
    if (resetView) leaveReset();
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
    if (!client || resetView) return;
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
    if (!client || resetView) return;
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
    login.hidden = !authPreview || Boolean(resetView);
    status.textContent = authPreview ? "试用版不会连接真实账户。" :
      resetView ? "暂时无法连接，请稍后重试。" :
      "无法加载同步服务，学习仍可继续。刷新页面后可重试。";
    render();
  }
  function startSync(api) {
    try {
      client = api.createClient(projectUrl, publishableKey, {
        auth: { detectSessionInUrl: false }
      });
      if (resetView === "confirm" && productionReset) verifyReset.disabled = false;
      client.auth.onAuthStateChange((event, session) => {
        setTimeout(() => {
          latestNormalUser = session?.user ?? null;
          normalAccountKnown = true;
          if (!resetView) applyNormalAccount();
          launcher.disabled = false;
          createAccount.disabled = false;
        });
      });
    } catch {
      syncUnavailable();
    }
  }
  if (authPreview) {
    // No fallback to the remote SDK, even if the build misses the fixture.
    if (globalThis.MokaPreviewAuth?.createClient) startSync(globalThis.MokaPreviewAuth);
    else {
      login.querySelector("button").disabled = true;
      syncUnavailable();
    }
  } else {
    sdk.onload = () => startSync(globalThis.supabase);
    sdk.onerror = syncUnavailable;
    document.head.append(sdk);
  }
})();
