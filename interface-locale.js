/* Interface preference is browser-local and never part of a study/sync record. */
(() => {
  const key = "mots-moka-ui-locale";
  let locale = "zh";
  try { if (localStorage.getItem(key) === "en") locale = "en"; } catch {}
  const copy = {
  "Mots & Moka · 多语单词手帐": "Mots & Moka · Vocabulary Journal",
  "切换学习语言": "Change study language",
  "设置": "Settings",
  "界面语言": "Interface language",
  "系统语言": "System language",
  "课程": "Study plan",
  "同步": "Sync",
  "关闭": "Close",
  "版权与来源（在新标签页打开）": "Copyright & sources (opens in a new tab)",
  "版权与来源": "Copyright & sources",
  "学习记录": "Study progress",
  "创建账号，跨设备同步学习记录。": "Create an account to sync your progress across devices.",
  "创建账号": "Create account",
  "页面导航": "Main navigation",
  "法语": "French",
  "西班牙语": "Spanish",
  "意大利语": "Italian",
  "德语": "German",
  "德语（Deutsch）": "German (Deutsch)",
  "背单词": "Learn",
  "词库": "Vocabulary",
  "复习": "Review",
  "训练": "Practice",
  "发音": "Pronunciation",
  "制定你的学习计划": "Create your study plan",
  "学习设置": "Study settings",
  "学习语言": "Study language",
  "目前的等级": "Current level",
  "每天学几个新词": "New words per day",
  "开始学习": "Start learning",
  "保存设置": "Save settings",
  "取消": "Cancel",
  "查变位": "See conjugation",
  "返回词库": "Back to vocabulary",
  "动词原形或变位": "Infinitive or conjugated form",
  "查询": "Search",
  "这次没有找到匹配。可以核对拼写或展开已收录的动词。": "No match. Check the spelling or browse the available verbs.",
  "过去分词": "Past participle",
  "你的答案": "Your answer",
  "填写空格中的词或表达": "Type the word or phrase that fills the gap",
  "重音与特殊字符": "Accents and special characters",
  "提交答案": "Submit answer",
  "学习等级": "Study level",
  "德语 C2 模块": "German C2 module",
  "语感分类": "Usage category",
  "全部语感分类": "All usage categories",
  "全部": "All",
  "Redewendungen · 地道习语": "Redewendungen · Idioms",
  "Kollokationen · 高级搭配": "Kollokationen · Advanced collocations",
  "Synonyme · 近义词辨析": "Synonyme · Near-synonyms",
  "Sprachregister · 语域与语气": "Sprachregister · Register and tone",
  "Argumentation · 高级论述表达": "Argumentation · Argumentation",
  "Wortschatz · 基础词汇": "Wortschatz · Core vocabulary",
  "Sprachgefühl · 德语语感": "Sprachgefühl · German usage",
  "结束本轮": "End this round",
  "本轮已完成的词卡": "Cards completed this round",
  "正在恢复登录状态…": "Restoring your session…",
  "没有不重复的已学词卡了。": "No other learned cards are available for this round.",
  "本轮完成": "Round complete",
  "继续训练": "Keep practicing",
  "返回训练首页": "Back to practice",
  "按例句填空": "Fill in the gap",
  "看中文默写": "Read the meaning and type the answer",
  "听音选词义": "Listen and choose the meaning",
  "看中文选词": "Choose the word from its meaning",
  "看图选词": "Look at the picture and choose the word",
  "选出合适的表达": "Choose the expression that fits",
  "播放单词发音": "Play the word",
  "播放例句": "Play the example",
  "请使用本卡的目标表达。首字母提示": "Use the expression from this card. First letters:",
  "✓ 答对了": "✓ Correct",
  "稍后再练本卡的目标表达": "Try this expression again later",
  "稍后再练这张卡": "Try this card again later",
  "继续": "Continue",
  "查询动词变位": "Look up verb conjugations",
  "已学过的词": "Learned words",
  "学完的词会出现在这里。": "Words you learn appear here.",
  "这个等级没有未学过的词卡。": "No unlearned cards at this level.",
  "已学": "Learned",
  "未学": "Not learned",
  "补充词卡待审校后导入。": "More cards will be added after review.",
  "添加表达": "Add a word or phrase",
  "词或表达（名词可带冠词）": "Word or phrase (articles are optional for nouns)",
  "中文释义": "Chinese meaning",
  "英文释义": "English meaning",
  "例句（用 ___ 代替完整词条，包含冠词）": "Example sentence (replace the full entry, including any article, with ___)",
  "例句中文": "Chinese translation of the example",
  "例句英文": "English translation of the example",
  "词性 · Part of speech": "Part of speech",
  "请选择": "Select an option",
  "音标（IPA，可选）": "Pronunciation (IPA, optional)",
  "保存到当前等级": "Save to this level",
  "今日待巩固": "To reinforce today",
  "到期旧词": "Due for review",
  "继续复习 · Resume": "Resume review",
  "开始复习": "Start review",
  "返回复习 · Back": "Back to review",
  "训练中心": "Practice",
  "单词答题训练": "Vocabulary practice",
  "学过一张卡后，就可以开始训练。": "Learn at least one card to start practicing.",
  "开始训练": "Start practice",
  "今日学习计划": "Today’s study plan",
  "今日新词剩余": "New words left today",
  "待复习": "To review",
  "今天的新词目标已达成。": "You reached today’s goal for new words.",
  "这个等级的新词已学完。": "You’ve learned all the new words at this level.",
  "这个等级暂时没有可学词卡。": "No cards are available at this level yet.",
  "本周打卡": "This week",
  "规则待定": "Coming soon",
  "浏览器存储不可用，学习记录可能无法在关闭页面后保留。": "Browser storage is unavailable. Progress may not be saved when you close this page.",
  "此浏览器无法朗读，请用 Safari 或 Chrome 打开。": "This browser can’t play speech. Try Safari or Chrome.",
  "声音未启动或播放中断，请检查设备音量和系统语音后重试。": "Playback did not start or was interrupted. Check your volume and system voices, then try again.",
  "播放失败，请检查系统是否安装了对应语言的语音。": "Playback failed. Check that your device has a voice for this language.",
  "请先写下答案。": "Enter an answer first.",
  "请选择语言和等级，并填写至少 1 个新词。": "Choose a language and level, and set a goal of at least one new word.",
  "请填好所有字段，并在例句里放一个 ___。": "Fill in all required fields and use exactly one ___ in the example.",
  "这个表达已经在当前语言的词库里。": "This expression is already in your vocabulary for this language.",
  "已加入词库。": "Added to vocabulary.",
  "同步学习进度": "Sync study progress",
  "邮箱": "Email",
  "密码": "Password",
  "登录后会合并此浏览器已有的学习记录。": "Signing in combines the progress in this browser with your account.",
  "登录并同步": "Sign in and sync",
  "注册后请查收确认邮件，再回来登录。": "After registering, confirm your email and then sign in.",
  "已有账号，去登录": "Already have an account? Sign in",
  "立即同步": "Sync now",
  "试用版不会连接真实账户。": "This preview does not connect to real accounts.",
  "忘记密码？": "Forgot password?",
  "忘记密码": "Forgot password",
  "重置密码": "Reset password",
  "输入账户邮箱，我们会发送重置密码的链接。": "Enter your account email address to request a password reset link.",
  "发送重置链接": "Send reset link",
  "返回登录": "Back to sign-in",
  "继续重置密码": "Continue to reset password",
  "重新获取重置链接": "Request a new link",
  "新密码": "New password",
  "确认新密码": "Confirm new password",
  "请使用至少 8 个字符。": "Use at least 8 characters.",
  "保存新密码": "Save new password",
  "这是安装与密码重置测试版。不会发送邮件，也不会修改真实密码。": "This is a test preview. No emails will be sent and your real password won’t change.",
  "模拟发送重置邮件": "Simulate sending a reset email",
  "模拟邮件已就绪。点击继续，体验从邮件打开的密码重置页面。": "The simulated email is ready. Continue to try the password reset page.",
  "暂时无法连接，请稍后重试。": "Could not connect. Try again shortly.",
  "正在请求重置链接…": "Requesting a reset link…",
  "如果此邮箱注册过，你将收到重置邮件。没看到时请检查垃圾邮件或稍后重试。": "If an account exists for this address, you’ll receive a reset email. If you don’t see it, check your spam folder or try again later.",
  "这是模拟重置，请使用测试密码。": "This is a simulated reset. Use a test password.",
  "正在核验重置链接…": "Verifying the reset link…",
  "重置链接已过期、已使用或无效。请重新获取。": "This reset link has expired, was already used, or is invalid. Request a new one.",
  "两次输入的密码不一致。": "The passwords don’t match.",
  "模拟重置成功，真实密码没有变化。": "The simulated reset succeeded. Your real password hasn’t changed.",
  "正在保存新密码…": "Saving the new password…",
  "新密码不能与旧密码相同。": "The new password must be different from the old password.",
  "暂时无法保存新密码，请重试。": "Could not save your new password. Try again.",
  "密码已重置。下次登录请使用新密码。": "Password reset. Use your new password the next time you sign in.",
  "密码已重置，请用新密码登录。": "Password reset. Sign in with your new password.",
  "点击继续，验证邮件中的一次性链接。": "Continue to verify the one-time link in your email.",
  "这是密码重置测试版。点击继续，体验模拟流程。": "This is a test preview. Continue to try a simulated password reset.",
  "退出登录": "Sign out",
  "正在恢复学习计划…": "Restoring your study plan…",
  "正在同步…": "Syncing…",
  "已同步": "Up to date",
  "另一台设备正在更新，稍后再同步。": "Another device is updating. Sync will retry shortly.",
  "同步失败，请保留当前页面后重试。": "Sync failed. Keep this page open and try again.",
  "同步暂时失败，学习记录已保留在此设备。": "Sync failed for now. Your progress is saved on this device.",
  "暂时无法恢复学习计划。请打开「设置 → 同步」重试。": "Could not restore your study plan. Go to Settings → Sync to retry.",
  "暂时无法保存进度，请保留当前页面并重试。": "Could not save your progress. Keep this page open and try again.",
  "尚未上传的记录已保存在此浏览器，下次登录会继续同步。": "Unsynced progress is saved here and will sync the next time you sign in.",
  "暂时无法退出，请重试。": "Could not sign out. Please try again.",
  "正在登录…": "Signing in…",
  "登录失败，请检查邮箱、密码和网络。": "Sign-in failed. Check your email, password and connection.",
  "正在创建账号…": "Creating your account…",
  "当前验证邮件只支持项目团队邮箱，请换一个邮箱。": "Verification is limited to team email addresses. Try a different address.",
  "验证邮件发送过于频繁，请稍后再试。": "Too many verification emails were requested. Try again later.",
  "密码不符合要求，请换一个更强的密码。": "Use a stronger password that meets the requirements.",
  "暂时无法创建账号，请检查邮箱和网络后重试。": "Could not create an account. Check your email address and connection, then try again.",
  "请查收确认邮件并验证邮箱，然后回来登录。如果已有账号，可以直接登录。": "Verify your email, then come back to sign in. If you already have an account, you can sign in now.",
  "暂时无法连接注册服务，请稍后再试。": "Registration is unavailable. Please try again later.",
  "无法加载同步服务，学习仍可继续。刷新页面后可重试。": "Sync couldn’t load. You can keep studying or reload to try again.",
  "版权与来源 · Mots & Moka": "Copyright & sources · Mots & Moka",
  "返回 Mots & Moka": "Back to Mots & Moka",
  "自主内容": "Original content",
  "第三方资料": "Third-party material",
  "词库选编与分级": "Vocabulary selection and grading",
  "法语：当前 A1–C2 新学词库由 Mots & Moka 自主选编和分级，词卡内容为项目编写。": "French: Mots & Moka independently selects and grades the current A1–C2 new-study vocabulary and creates its card content.",
  "西班牙语：当前 A1–C2 新学词库由 Mots & Moka 自主选编和分级，词卡内容为项目编写。": "Spanish: Mots & Moka independently selects and grades the current A1–C2 new-study vocabulary and creates its card content.",
  "德语：当前 A1–C2 新学词卡由 Mots & Moka 编写和分级，部分选词参考历史候选复核，相关来源与商用授权仍在核查。旧版 C2 已退役，不随本站发布。": "German: Mots & Moka writes and grades the current A1–C2 learning cards. Some vocabulary selection draws on reviewed historical candidates; provenance and commercial-use permissions remain under review. The retired C2 deck is not distributed with this site.",
  "意大利语：项目负责分级与教学整理。当前词库含 KELLY 来源条目和项目自主增补；C1–C2 自主增补参考 CEFR 能力描述与 Nuovo Espresso 5/6 目录中的教学目标，未复制教材词表、课文或练习。": "Italian: Mots & Moka grades and prepares teaching materials. The current vocabulary includes KELLY entries and independent additions. The C1–C2 additions draw on CEFR descriptors and teaching objectives outlined in the Nuovo Espresso 5/6 tables of contents, without reproducing textbook word lists, readings or exercises.",
  "CEFR 是能力参考，不是官方逐词分级或背书。": "The CEFR is a proficiency reference, not an official word-by-word classification or endorsement.",
  "欧洲委员会 CEFR 能力描述": "Council of Europe CEFR descriptors",
  "当前意大利语词库含经项目重新分级和教学补充的条目。": "The current Italian vocabulary includes entries regraded and supplemented by the project.",
  "旧版条目仍随本站分发，仅用于已有学习记录，不用于当前法语新词学习。": "Legacy entries are still distributed with this site for existing study records only. They are not used in current French new-word study.",
  "自主词库和原创课程中的受保护内容，由相应权利人在依法享有的范围内保留全部权利。免费学习不等于获得商业使用许可。本说明不限制法定例外或已有效授予的权利。": "The respective rights holders reserve all rights they legally hold in protected original vocabulary and course content. Free access for learning does not grant permission for commercial use. This notice does not limit statutory exceptions or valid prior grants.",
  "项目对标注为这些来源的部分词条做过筛选、重排和教学补充。相关材料及适用的改编继续按原许可证使用，不受上述原创权利声明限制。": "Some entries from these sources were selected, reorganized and supplemented for teaching. These materials and applicable adaptations remain under their original licenses; the statement about original content does not restrict those licenses.",
  "：": ": ",
  "。": "."
};
  const dynamic = [
    [/^播放 (.+) 的发音$/, (_, term) => "Play pronunciation: " + term],
    [/^播放 (.+)$/, (_, term) => "Play " + term],
    [/^例如 (.+) 或 (.+)$/, (_, a, b) => "e.g. " + a + " or " + b],
    [/^查看已收录的 (\d+) 个动词$/, (_, n) => "Browse " + n + " verbs"],
    [/^(法语|意大利语|德语)动词变位$/, (_, name) => copy[name] + " verb conjugation"],
    [/^写出(法语|意大利语|德语|西班牙语)词或表达（名词可省略冠词）$/, (_, name) => "Type the " + copy[name] + " word or phrase (noun articles are optional)"],
    [/^下一轮有 (\d+) 张不重复词卡。$/, (_, n) => "The next round has " + n + " different cards."],
    [/^练完 (\d+) 张卡，(\d+) 张答错后重练。$/, (_, n,m) => n + " cards completed; " + m + " retried after a mistake."],
    [/^(法语|意大利语|德语|西班牙语)( · .+ · \d+) 张卡( · 自主词库)?$/, (_, name, count, own) => copy[name] + count + " cards" + (own ? " · Original vocabulary" : "")],
    [/^(已学过|未学过|课堂词汇) · (\d+) 张$/, (_, label, n) => ({"已学过":"Learned","未学过":"Not learned","课堂词汇":"Classroom vocabulary"}[label]) + " · " + n + " cards"],
    [/^(已学词卡|本级已学) (\d+) 张$/, (_, label, n) => n + " cards learned" + (label === "本级已学" ? " at this level" : "")],
    [/^今日进度 (.+)$/, (_, value) => "Today’s progress: " + value],
    [/^周([一二三四五六日])$/, (_, day) => ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]["一二三四五六日".indexOf(day)]],
    [/^(.+) · (\d+) 张$/, (_, label, n) => (copy[label] ?? label) + " · " + n + " cards"],
    [/^FLELex A2 原始词表（(\d+) 个词形）$/, (_, n) => "FLELex A2 source list (" + n + " forms)"],
    [/^来源：François.+$/, () => "Source: François et al. (2014), Pintard and François (2020), FLELex / Beacco, CC BY-NC-SA 4.0. Entries with meanings and examples are available for study."]
  ];
  function translate(text) {
    if (Object.hasOwn(copy, text)) return copy[text];
    for (const [pattern, format] of dynamic) if (pattern.test(text)) return text.replace(pattern, format);
    return text;
  }
  window.MokaLocale = {
    get: () => locale,
    refresh: (root) => { if (locale === "en") localize(root); },
    set(value) {
      if (value !== "en" && value !== "zh") return;
      locale = value;
      try { localStorage.setItem(key, value); } catch {}
      document.documentElement.lang = value === "en" ? "en" : "zh-CN";
      localize(document);
    },
    t: (zh, en) => locale === "en" ? (en ?? translate(zh)) : zh
  };
  // Legacy renderers produce Chinese UI strings. Translate only text and
  // accessibility labels, never HTML, option values, answers or stored data.
  const textBefore = new WeakMap(), attrBefore = new WeakMap();
  const skip = "script, style, [data-user-content], [lang]:not(html), [data-option], [data-unit-choice]";
  const attrs = ["aria-label","placeholder","title","alt"];
  const han = /[\u3400-\u9fff：。]/u;
  function localize(root) {
    if (!root.isConnected || (root.nodeType === 1 && root.closest(skip))) return;
    function localText(node) {
      if (node.parentElement?.closest(skip)) return;
      const old = textBefore.get(node);
      const current = node.nodeValue;
      const original = old?.en === current ? old.zh : current;
      if (!han.test(original)) return;
      const english = original.replace(/\S(?:[\s\S]*\S)?/, translate);
      if (english !== original) textBefore.set(node, {zh: original, en: english});
      const result = locale === "en" ? english : original;
      if (result !== current) node.nodeValue = result;
    }
    function localAttrs(el) {
      if (el.closest(skip)) return;
      for (const name of attrs) {
        const value = el.getAttribute(name);
        if (!value) continue;
        const previous = attrBefore.get(el)?.[name];
        const original = previous?.en === value ? previous.zh : value;
        if (!han.test(original)) continue;
        const en = translate(original);
        if (en !== original) {
          const values = attrBefore.get(el) ?? {};
          values[name] = {zh: original,en}; attrBefore.set(el,values);
        }
        const output = locale === "en" ? en : original;
        if (output !== value) el.setAttribute(name,output);
      }
    }
    if (root.nodeType === 3) { localText(root); return; }
    if (root.nodeType === 1) localAttrs(root);
    for (const el of root.querySelectorAll("[aria-label],[placeholder],[title],[alt]")) localAttrs(el);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) localText(walker.currentNode);
  }
  function start() {
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
    localize(document);
    new MutationObserver(records => {
      if (locale !== "en") return;
      for (const change of records) {
        if (change.type === "characterData") localize(change.target);
        else for (const node of change.addedNodes) if (node.nodeType === 1 || node.nodeType === 3) localize(node);
      }
    }).observe(document.documentElement, {subtree: true, childList: true, characterData: true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();

