function createClassroom(view) {
  const english = () => window.MokaLocale?.get() === "en";
  const t = (zh, en) => english() ? en : zh;
  const mixed = (both, en) => english() ? en : both;
  const scenesEn = {
    "02": "Ryan is alone in the square. Giulia thinks he is Luca’s friend and introduces herself. They exchange names and talk about where they come from and where they live now. Luca is not there.",
    "04": "Ryan orders breakfast for himself and a friend at a café counter in town. A barista is the person who serves customers at the counter.",
    "06": "Ryan and Luca are chatting on a terrace in the square. Luca mentions a meal with his family, and Ryan asks about them. Luca shows him a fictional family photo. You don’t have to share any details about your own family.",
    "07": "Ryan goes into a grocery shop in a small Italian town. The shop assistant serves him at the counter. He points to a loaf and asks the price, then buys milk and pasta, asks for the total, and pays. The prices are made up: €2 for the bread and €5 for the other items, or €7 altogether.",
    "08": "At a crossroads, Ryan asks a passer-by for directions. Turn right first, then left.",
    "10": "Ryan spends a day in a town he knows well. The four short scenes are in chronological order, but you can study them separately. Try listening before looking at the translation. There are no new words to memorize."
  };
  function lessonLevel(level) {
    return english() ? level?.replace("A1 入门综合复习","A1 beginner review").replace("A1 入门","A1 beginner") : level;
  }
  function italianScene(lesson) {
    return english() && scenesEn[lesson.id] ? lessonText("**Scene**\n" + scenesEn[lesson.id]) : lessonText(lesson.scene);
  }
  const sources = {
    fr: { title: "Français de zéro", subtitle: "法语零基础课堂" },
    it: { title: "Italiano da zero", subtitle: "零基础迷你课堂", file: "lessons/italiano-da-zero.json?v=19" }
  };
  const ui = {
    get back() { return t("返回课程", "Back to lessons"); }, get training() { return t("返回训练中心", "Back to Training"); }, completed: "Completed", available: "Start lesson",
    progress: "lessons complete", soon: "Coming soon", dialogue: "Dialogue", passage: "Reading",
    vocabulary: "Key words", grammar: "Mini grammar", quiz: "Quick practice", speaking: "Say it out loud",
    repeat: { en: "Listen, pause, then say each line aloud on your own.", zh: "先听一遍，停下来，再试着独立说出每一句。" },
    normal: "Play", correct: "Correct", retry: "Try again", complete: "Complete Lesson",
    minutes: "min", failed: "The lessons could not load.", reload: "Try again", loading: "Loading lessons…"
  };

  const courses = new Map([["fr", {course: frenchCourse}]]);
  let numberAnswers={};
  function startNumbers(id){
    if(id!=="10")return;
    const course=courses.get(state.language)?.course;
    if(!course)return;
    numberAnswers={};
    classroomNumbers.prepare(course.lessons.find(l=>l.id===id),course.language);
  }
  let selectedLesson = null;
  let showCompletion = false;
  let dialogueAudio = null;
  let dialogueScene = "";
  function lessonText(text = "", {subheadings = false} = {}) {
    const inline = line => escapeHtml(line).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return text.split(/\n/).map(line => {
      if (!english()) return line;
      const heading = line.match(/^\*\*(.+?) \/ [^*]+\*\*$/);
      if (heading) return "**" + heading[1] + "**";
      if (line.startsWith("拓展（可照读）：")) return line.replace("拓展（可照读）：","Optional practice (read aloud): ");
      if (line.startsWith("可照读拓展：")) return line.replace("可照读拓展：","Optional practice (read aloud): ").split(" / ").slice(0, 2).join(" · ");
      return line;
    }).filter(line => {
      if (english() && (line.startsWith("ZH:") || /[\u3400-\u9fff]/.test(line))) return false;
      if (!line.trim() || /^\|[\s|:-]+$/.test(line)) return false;
      return true;
    }).map(line => {
      const heading = subheadings && line.match(/^\*\*([^*]+)\*\*$/);
      if (heading) return `<h3>${escapeHtml(heading[1])}</h3>`;
      const row = line.startsWith("|") ? line.trim().slice(1,-1).split("|").map(cell => cell.trim()) : null;
      const cells = row || [line.replace(/^(EN|ZH): /, "")];
      return `<p>${cells.map(inline).join(" · ")}</p>`;
    }).join("");
  }

  function open(id = null) {
    startNumbers(id);
    stopDialogue();
    selectedLesson = id;
    showCompletion = false;
  }

  function trainingCard(language) {
    const source = sources[language];
    return source ? `<section class="card training-card">
      <h2 lang="${language}">${escapeHtml(source.title)}</h2>
      <p class="muted">${escapeHtml(t(source.subtitle, language === "fr" ? "French for complete beginners" : "Italian for complete beginners"))} · Pre-A1</p>
      <button type="button" class="primary wide" data-page="classroom">${t("进入迷你课堂","Open mini course")}</button>
    </section>` : "";
  }

  function translatedLines(item) {
    return (english() ? ["en"] : ["en", "zh"]).filter(language => item[language]).map(language =>
      `<p class="muted lesson-translation" lang="${language}">${escapeHtml(item[language])}</p>`).join("");
  }

  function inlineTranslation(item) {
    const text = (english() ? ["en"] : ["en", "zh"]).filter(language => item[language]).map(language =>
      `<span lang="${language}">${escapeHtml(item[language])}</span>`).join(" ");
    return text ? `<p class="muted lesson-translation">${text}</p>` : "";
  }

  function loadCourse(language, source) {
    courses.set(language, { pending: true });
    fetch(source.file).then(response => {
      if (!response.ok) throw new Error("Course unavailable");
      return response.json();
    }).then(course => {
      classroomNumbers.attach(course);
      courses.set(language, { course });
    }).catch(() => {
      courses.set(language, { error: true });
    }).finally(() => {
      if (page === "classroom" && state.language === language) render();
    });
  }

  function renderPage(language) {
    const source = sources[language];
    if (!source) return "";
    const result = courses.get(language);
    if (!result) loadCourse(language, source);
    if (!result?.course) {
      return `<button type="button" class="classroom-back" data-page="training">${ui.training}</button>
      <section class="card">
        <p role="status">${result?.error ? ui.failed : ui.loading}</p>
        ${result?.error ? `<button type="button" data-classroom-reload>${ui.reload}</button>` : ""}</section>`;
    }
    const { course } = result;
    const lesson = course.lessons.find(item => item.id === selectedLesson);
    if (!lesson) return catalog(course);
    if (language === "fr") return renderFrenchLesson(lesson, localLesson(course, lesson), showCompletion, audioButton, dialogueControl, translatedLines, inlineTranslation, exercises);
    return showCompletion && localLesson(course, lesson).linkedCardIds
      ? completionPage(course, lesson) : lessonPage(course, lesson);
  }

  function lessonKey(course, lesson) {
    return course.id + "/" + lesson.id;
  }

  function localLesson(course, lesson) {
    const value=state.classroomProgress[lessonKey(course, lesson)] ?? {};
    return lesson.id==="10" ? {...value,answers:{...value.answers,...numberAnswers}} : value;
  }

  function completedCount(course) {
    return course.lessons.filter(lesson => localLesson(course, lesson).completedAt).length;
  }

  function catalog(course) {
    const lang = escapeHtml(course.language);
    const cards = Array.from({ length: course.totalLessons }, (_, index) => {
      const id = String(index + 1).padStart(2, "0");
      const lesson = course.lessons.find(item => item.id === id);
      if (!lesson) return `<li class="lesson-soon"><span>Lesson ${id}</span><small>${ui.soon}</small></li>`;
      const completed = localLesson(course, lesson).completedAt;
      if (lang === "fr") {
        const status = completed ? "Complete" : "Start Lesson";
        return `<li><button type="button" class="card lesson-link" data-classroom-lesson="${id}">
          <span class="fr-catalog-number">Lesson ${id}</span>
          <strong class="fr-catalog-title" lang="fr">${escapeHtml(lesson.title)}</strong>
          <span class="lesson-status" lang="en">${completed ? "✓ " : ""}${status}</span>
          <small class="fr-catalog-meta"><span lang="en">${escapeHtml(lesson.topic.en)}</span> · ${escapeHtml(lesson.minutes)} ${ui.minutes}${escapeHtml(lesson.timingNote)}
            ${english() ? "" : `<span lang="zh">${escapeHtml(lesson.topic.zh)}</span>`}</small>
        </button></li>`;
      }
      return `<li><button type="button" class="card lesson-link" data-classroom-lesson="${id}">
        <span><strong>Lesson ${id} — <span lang="${lang}">${escapeHtml(lesson.title)}</span></strong>
        <small lang="en">${escapeHtml(lesson.topic.en)} · ${escapeHtml(lesson.minutes)} ${ui.minutes}${escapeHtml(lesson.timingNote)}</small>
        ${english() ? "" : `<small lang="zh">${escapeHtml(lesson.topic.zh)}</small>`}</span>
        <span class="lesson-status">${completed ? "✓ " + ui.completed : ui.available}</span>
      </button></li>`;
    }).join("");
    return `<button type="button" class="classroom-back" data-page="training">${ui.training}</button>
    <section class="card hero classroom-hero">
      <h1 lang="${lang}" tabindex="-1">${escapeHtml(course.title[course.language])}</h1>
      <p><span lang="en">${escapeHtml(course.title.en)}</span>${english() ? "" : ` · <span lang="zh">${escapeHtml(course.title.zh)}</span>`} · ${escapeHtml(course.level)}</p>
      <p class="muted">${completedCount(course)} / ${course.totalLessons} ${ui.progress}</p>
    </section>
    <ol class="lesson-list${lang === "fr" ? " fr-catalog" : ""}" aria-label="${mixed("Lessons · 课程目录", "Lessons")}">${cards}</ol>`;
  }

  function audioButton(text, label = `${ui.normal}: ${text}`) {
    return `<div class="lesson-audio">
      <button type="button" class="lesson-play" data-classroom-say="${escapeHtml(text)}"
        aria-label="${escapeHtml(label)}" lang="en"><span aria-hidden="true">▶</span> ${ui.normal}</button>
    </div>`;
  }

  function dialogueControl(scene) {
    const playing = scene === dialogueScene && dialogueAudio && !dialogueAudio.paused && !dialogueAudio.ended;
    return {
      label: playing ? t("暂停对话","Pause dialogue") : t("播放完整对话","Play full dialogue"),
      icon: playing ? "⏸" : "▶"
    };
  }

  function updateDialogueControl() {
    for (const button of view.querySelectorAll("[data-classroom-dialogue]")) {
      const { label, icon } = dialogueControl(button.dataset.classroomDialogue);
      button.setAttribute("aria-label", label);
      button.querySelector("span").textContent = icon;
    }
  }

  function stopDialogue() {
    if (!dialogueAudio) return;
    const audio = dialogueAudio;
    dialogueAudio = null;
    audio.pause();
    updateDialogueControl();
  }

  function showDialogueError(audio) {
    if (audio !== dialogueAudio) return;
    const header = view.querySelector(`[data-classroom-dialogue="${dialogueScene}"]`)?.parentElement;
    if (!header || header.nextElementSibling?.matches(".speech-status")) return;
    const status = document.createElement("p");
    status.className = "speech-status";
    status.setAttribute("role", "status");
    status.textContent = t("无法播放对话音频，请重试。","Could not play the dialogue. Try again.");
    header.after(status);
    updateDialogueControl();
  }

  function toggleDialogue(source, scene) {
    if (scene !== dialogueScene) stopDialogue();
    dialogueScene = scene;
    view.querySelector(".speech-status")?.remove();
    if (!dialogueAudio || dialogueAudio.error) {
      const audio = new Audio(source);
      dialogueAudio = audio;
      for (const event of ["play", "pause", "ended"]) {
        audio.addEventListener(event, () => {
          if (audio === dialogueAudio) updateDialogueControl();
        });
      }
      audio.addEventListener("error", () => showDialogueError(audio));
    }
    const audio = dialogueAudio;
    if (!audio.paused && !audio.ended) {
      audio.pause();
    } else {
      cancelStudySpeech();
      stopFeedbackTone();
      if (audio.ended) audio.currentTime = 0;
      audio.play().catch(error => {
        if (error.name !== "AbortError") showDialogueError(audio);
        updateDialogueControl();
      });
    }
    updateDialogueControl();
  }

  function lines(items, language, { speakerStyle = false, messageStyle = false, speakerIcons = {}, showTranslations = true } = {}) {
    return `<ul class="lesson-lines">${items.map((item, index) => {
      const reply = messageStyle ? item.speaker !== items[0].speaker : speakerStyle && index % 2;
      const showSpeaker = item.speaker && (!messageStyle || item.speaker !== items[index - 1]?.speaker);
      return `<li class="lesson-line${reply ? " reply" : ""}">
      <div>
        ${showSpeaker ? `<small class="lesson-speaker"><span aria-hidden="true">${escapeHtml(speakerIcons[item.speaker])}</span>${escapeHtml(item.speaker)}</small>` : ""}
        <p lang="${language}">${escapeHtml(item[language])}</p>
        ${showTranslations ? inlineTranslation(item) : ""}
        ${item.label ? inlineTranslation(item.label) : ""}
        ${item.source ? `<small>${escapeHtml(item.source)}</small>` : ""}
      </div>
      ${audioButton(item[language])}
    </li>`;
    }).join("")}</ul>`;
  }

  function exercises(items, course, progress) {
    return items.map((item, index) => {
      const picked = progress.answers?.[item.id]?.choice;
      const correctOption = item.options[item.answer];
      const answerLanguage = correctOption[course.language] ? course.language : "en";
      return `<fieldset class="lesson-question">
        <legend>Q${index + 1}. <span lang="en">${escapeHtml(item.question.en)}</span>${english() ? "" : `<span lang="zh" class="muted lesson-quiz-translation">${escapeHtml(item.question.zh)}</span>`}
        </legend>
        ${item.question[course.language] ? `<p lang="${course.language}">${escapeHtml(item.question[course.language])}</p>` : ""}
        ${item.context ? lessonText(item.context) : ""}
        ${item.listening ? `<div><button type="button" class="lesson-play" data-classroom-listen="${escapeHtml(item.id)}" aria-label="${t("播放听力题","Play listening question")}">▶ Play</button></div>` : ""}
        <div class="lesson-options">${item.options.map((option, choice) => {
          const language = option[course.language] ? course.language : "en";
          const result = picked !== undefined && choice === item.answer ? "correct" : choice === picked ? "incorrect" : "";
          return `<button type="button" data-classroom-question="${escapeHtml(item.id)}" data-classroom-choice="${choice}"
            aria-pressed="${choice === picked}" class="${result}">
            <span lang="${language}">${escapeHtml(option[language])}</span>
            ${!english() && option.en && option.zh ? `<span lang="zh" class="muted lesson-quiz-translation">${escapeHtml(option.zh)}</span>` : ""}

          </button>`;
        }).join("")}</div>
        ${picked === undefined ? "" : `<div class="lesson-feedback" role="status">
          <strong${picked === item.answer ? "" : ' class="lesson-retry"'}><span lang="en">${picked === item.answer ? ui.correct : ui.retry}</span>${english() ? "" : ` · <span lang="zh">${picked === item.answer ? "答对了" : "再试一次"}</span>`}</strong>
          ${picked === item.answer && !item.listening ? "" : `<p><span lang="en">Correct answer</span>${english() ? "" : ` · <span lang="zh">正确答案</span>`} <strong lang="${answerLanguage}">${escapeHtml(correctOption[answerLanguage])}</strong></p>`}
          ${item.listening ? `<p lang="${course.language}">${escapeHtml(item.listening)}</p>` : ""}
          ${translatedLines(item.feedback)}
        </div>`}
      </fieldset>`;
    }).join("");
  }

  const incompleteLessonMessage = () => mixed("Answer all questions to complete the lesson. · 完成所有随堂题后即可结课。","Answer all questions to complete the lesson.");

  function exercisesDone(lesson, progress) {
    return lesson.exercises.every(item => item.options[progress.answers?.[item.id]?.choice]);
  }

  function boundCardIds(lesson) {
    return lesson.vocabulary.map(cardBinding).filter(Boolean);
  }

  function cardBinding(item) {
    return item.cardId || (builtInById.has(item.pendingCardId) ? item.pendingCardId : null);
  }

  function lessonReadings(lesson) {
    return lesson.readings || [{id:"1", ...lesson.reading}];
  }

  function readingBlock(reading, language) {
    const isDialogue = reading.type === "dialogue";
    const { label, icon } = dialogueControl(reading.id);
    return `<section class="card">
      <div class="lesson-reading-header">
        <h2>${escapeHtml((english() ? reading.title?.split(" / ")[0] : reading.title) || (isDialogue ? ui.dialogue : ui.passage))}</h2>
        <button type="button" class="lesson-play dialogue-play" data-classroom-dialogue="${escapeHtml(reading.id)}" aria-label="${label}"><span aria-hidden="true">${icon}</span></button>
      </div>
      ${lines(reading.lines, language, {speakerStyle:isDialogue,messageStyle:reading.format === "messages",speakerIcons:reading.speakerIcons})}
      ${lessonText(reading.notes)}
    </section>`;
  }

  function modelText(model) {
    const text = model.slice(model.indexOf("：") + 1);
    return english() ? text.replace(/（[^）]*[\u3400-\u9fff][^）]*）/g, "") : text;
  }

  function speakingBlock(lesson, language) {
    if (!lesson.speaking && !lesson.speakingText) return "";
    if (!lesson.speakingText) return `<section class="card"><h2>${ui.speaking}</h2>${translatedLines(ui.repeat)}
      ${lines(lesson.speaking, language)}</section>`;
    return `<section class="card"><h2>${ui.speaking}</h2><div class="muted lesson-translation">${lessonText(lesson.speakingText)}</div>
      ${lesson.models.length ? `<details><summary>${mixed("Show model · 揭示示范","Show model")}</summary>
        ${lines(lesson.models.map(model => typeof model === "string" ? {[language]: modelText(model)} : model), language)}
      </details>` : ""}
      ${lesson.speakingTasks.map(task => `<div class="lesson-role-task">
        <h3>${escapeHtml(task.task)}</h3>
        ${task.prompt.startsWith("（") ? `<p>${escapeHtml(task.prompt)}</p>` : audioButton(task.prompt, t("播放搭档台词","Play your partner’s line"))}
        <details><summary>${mixed("Show model · 揭示示范","Show model")}</summary>${lines([{[language]: task.model}], language, {showTranslations:false})}</details>
      </div>`).join("")}
    </section>`;
  }

  const italianGrammarExtras = {
    "02": "Italian often leaves out subject pronouns such as io (I) and tu (you). Vengo dalla Cina is for recognition only in this lesson.",
    "03": "Ho means “I have.”",
    "07": "Quanto viene in tutto? means “How much is it altogether?” Learn to recognize it; Quanto costa? is still the main expression for asking an item’s price.",
    "10": "Use the two expressions below if you get stuck. They are optional practice, not assessed vocabulary."
  };

  function grammarSections(text, lessonId) {
    const groups = { en: [], zh: [] };
    const shared = [];
    let columns = null;
    for (const raw of text.split("\n")) {
      const row = raw.trim();
      if (!row || row.startsWith("内部")) continue;
      if (row.startsWith("|")) {
        if (/^\|[\s|:-]+$/.test(row)) continue;
        const cells = row.slice(1, -1).split("|").map(cell => cell.trim());
        if (cells.includes("English") && cells.includes("中文")) {
          const priceColumn = cells.indexOf("Prezzo");
          columns = { it: priceColumn >= 0 ? priceColumn : cells.indexOf("Italiano"), en: cells.indexOf("English"), zh: cells.indexOf("中文"), price: priceColumn >= 0 };
          continue;
        } else if (cells[0] === "Item") {
          columns = null;
        }
        if (columns) {
          for (const language of ["en", "zh"]) {
            const situation = columns.price ? cells[0] : columns.it === 1 ? cells[0].split(" / ")[language === "en" ? 0 : 1] : "";
            groups[language].push([situation, cells[columns.it], cells[columns[language]]].filter(Boolean).join(" · "));
          }
        } else shared.push(row);
        continue;
      }
      columns = null;
      const labelled = row.match(/^(EN|ZH): *(.*)$/);
      const example = row.startsWith("- ") && row.slice(2).split(" / ");
      if (labelled) groups[labelled[1].toLowerCase()].push(labelled[2]);
      else if (example.length === 3) {
        groups.en.push(example[0] + " · " + example[1]);
        groups.zh.push(example[0] + " · " + example[2]);
      } else if (row.startsWith("**") && row.endsWith("**") && row.includes(" / ")) {
        const [english, chinese] = row.slice(2,-2).split(" / ", 2);
        groups.en.push(`**${english}**`);
        groups.zh.push(`**${chinese}**`);
      } else if (/^[\u3400-\u9fff]/.test(row.replace(/^\*\*/, ""))) groups.zh.push(row);
      else shared.push(row);
    }
    if (english() && italianGrammarExtras[lessonId]) {
      const insert = lessonId === "10" ? groups.en.findIndex(line => line.startsWith("Non capisco.")) : -1;
      if (insert === -1) groups.en.push(italianGrammarExtras[lessonId]);
      else groups.en.splice(insert, 0, italianGrammarExtras[lessonId]);
    }
    return `<div class="lesson-grammar-language" lang="en">${lessonText(groups.en.join("\n"), {subheadings:true})}${lessonText(shared.join("\n"))}</div>
      ${english() ? "" : `<div class="lesson-grammar-language muted lesson-translation" lang="zh">${lessonText(groups.zh.join("\n"), {subheadings:true})}</div>`}`;
  }

  function lessonPage(course, lesson) {
    const progress = localLesson(course, lesson);
    const allLinked = progress.linkedCardIds && boundCardIds(lesson).every(id => progress.linkedCardIds.includes(id));
    const language = escapeHtml(course.language);
    const readings = lessonReadings(lesson);
    const hasMessageDialogue = readings.some(reading => reading.format === "messages");
    return `<article class="classroom-lesson">
      <button type="button" class="classroom-back" data-classroom-catalog>${ui.back}</button>
      <section class="card hero classroom-hero">
        <h1 tabindex="-1">Lesson ${escapeHtml(lesson.id)} — <span lang="${language}">${escapeHtml(lesson.title)}</span></h1>
        <p class="lesson-meta"><span lang="en">${escapeHtml(lesson.topic.en)}</span>${english() ? "" : ` · <span lang="zh">${escapeHtml(lesson.topic.zh)}</span>`} · ${escapeHtml(lessonLevel(lesson.level || course.level))} · ${escapeHtml(lesson.minutes)} ${ui.minutes}${escapeHtml(lesson.timingNote)}</p>
        ${lesson.cover ? `<img class="lesson-cover" src="${escapeHtml(lesson.cover)}" alt="${escapeHtml(mixed(lesson.coverAlt.en + " " + lesson.coverAlt.zh, lesson.coverAlt.en))}" ${lesson.coverWidth && lesson.coverHeight ? `width="${escapeHtml(lesson.coverWidth)}" height="${escapeHtml(lesson.coverHeight)}"` : ""}>` : ""}
        ${lesson.objective ? `<h2>${mixed("Learning objective · 学习目标","Learning objective")}</h2>${translatedLines(lesson.objective)}` : ""}
        ${hasMessageDialogue ? italianScene(lesson) : ""}
      </section>
      ${lesson.scene && !hasMessageDialogue ? `<section class="card">${lesson.warmUp ? `<h2>${mixed("Warm-up · 热身","Warm-up")}</h2>${lessonText(lesson.warmUp)}` : ""}${italianScene(lesson)}</section>` : ""}
      ${readings.map(reading => readingBlock(reading, language)).join("")}
      ${lesson.vocabulary.length ? `<section class="card"><h2>${ui.vocabulary}</h2>${lines(lesson.vocabulary, language)}
        ${lesson.extraExpressions?.length ? `<h3>${mixed("Extra expressions · 辅助表达","Extra expressions")}</h3>${lines(lesson.extraExpressions, language)}` : ""}
      </section>` : ""}
      ${classroomNumbers.panel(lesson,t)}
      <section class="card lesson-grammar"><h2>${ui.grammar}</h2>
        ${lesson.grammarText ? grammarSections(lesson.grammarText, lesson.id) : `
        <h3><span lang="en">${escapeHtml(lesson.grammar.title.en)}</span>${english() ? "" : ` · <span lang="zh">${escapeHtml(lesson.grammar.title.zh)}</span>`}</h3>
        ${lesson.grammar.body.en.map(text => `<p lang="en">${escapeHtml(text)}</p>`).join("")}
        ${english() ? "" : lesson.grammar.body.zh.map(text => `<p lang="zh" class="muted lesson-translation">${escapeHtml(text)}</p>`).join("")}`}
      </section>
      <section class="card"><h2>${ui.quiz}</h2>${lessonText(lesson.preQuiz)}${exercises(lesson.exercises, course, progress)}</section>
      ${speakingBlock(lesson, language)}
      ${lesson.reviewWords?.length || lesson.vocabularyNotes ? `<section class="card"><h2>${mixed("Review words · 复习核心表达","Review words")}</h2>
        ${lesson.reviewWords?.length ? lines(lesson.reviewWords, language) : ""}${lessonText(lesson.vocabularyNotes)}</section>` : ""}
      ${allLinked ? `<button type="button" class="wide lesson-complete" data-classroom-complete>✓ ${ui.completed}${english() ? " · View results" : " · 查看完成结果"}</button>`
        : `<button type="button" class="primary wide" data-classroom-complete>${progress.linkedCardIds ? t("同步本课词汇","Sync lesson vocabulary") : ui.complete}</button>`}
      <p role="status" class="muted lesson-translation lesson-save-status" hidden></p>
    </article>`;
  }

  function completionPage(course, lesson) {
    const id = lessonKey(course, lesson);
    const status = lesson.vocabulary.map(item => {
      const progress = state.history[cardBinding(item)];
      return { item, learned: Boolean(progress), added: progress?.classroomIntro?.lessonId === id };
    });
    const added = status.filter(card => card.added).length;
    return `<section class="card hero classroom-hero">
      <h1 tabindex="-1" lang="en">Bravo! Lesson completed!</h1>
      <p>${t("课堂完成进度","Lesson progress")} ${completedCount(course)} / ${course.totalLessons}</p>
      <div class="counts"><div><strong>${added}</strong>${t("新增已学词","New words learned")}</div><div><strong>${added}</strong>${t("加入复习","Added to review")}</div></div>
    </section>
    <section class="card">
      <h2>${t("本课核心表达","Key expressions")}</h2>
      <ul class="lesson-list lesson-results">${status.map(({ item, learned, added }) => `<li>
        <div><strong lang="${course.language}">${escapeHtml(item[course.language])}</strong>${inlineTranslation(item)}</div>
        <span class="lesson-status">${added ? t("本课新增","New in this lesson") : learned ? t("此前已学","Already learned") : cardBinding(item) ? t("未学","Not learned") : t("待补入词库","Not yet in vocabulary")}</span>
      </li>`).join("")}</ul>
    </section>
    <button type="button" class="wide" data-classroom-catalog>${t("返回课堂目录","Back to lessons")}</button>
    <button type="button" class="wide review-action" data-study="review">${t("开始复习","Start review")}</button>`;
  }

  function navigateLesson(id, completion = false) {
    if(!completion)startNumbers(id);
    stopDialogue();
    selectedLesson = id;
    showCompletion = completion;
    cancelStudySpeech();
    stopFeedbackTone();
    render();
    view.querySelector("h1")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  view.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || page !== "classroom") return;
    const { classroomLesson, classroomSay, classroomQuestion, classroomChoice } = button.dataset;
    const course = courses.get(state.language)?.course;
    const lesson = course?.lessons.find(item => item.id === selectedLesson);
    if (lesson && button.dataset.numberGroup) {
      classroomNumbers.play(lesson,button);
      return;
    }
    classroomNumbers.stop();
    if (button.hasAttribute("data-classroom-reload")) {
      courses.delete(state.language);
      render();
    } else if (button.hasAttribute("data-classroom-catalog")) {
      navigateLesson(null);
    } else if (classroomLesson && course?.lessons.some(item => item.id === classroomLesson)) {
      navigateLesson(classroomLesson);
    } else if (lesson && classroomSay) {
      speakText(classroomSay, course.language, button, 1);
    } else if (lesson && button.hasAttribute("data-classroom-dialogue")) {
      const reading = lessonReadings(lesson).find(scene => scene.id === button.dataset.classroomDialogue);
      if (reading?.audio) {
        toggleDialogue(reading.audio, reading.id);
      } else if (reading) {
        const dialogue = reading.lines.map(line => line[course.language]).join(" ");
        speakText(dialogue, course.language, button, 1);
      }
    } else if (lesson && button.dataset.classroomListen) {
      const question = lesson.exercises.find(item => item.id === button.dataset.classroomListen);
      if (question?.listening) speakText(question.listening, course.language, button, 1);
    } else if (lesson && button.hasAttribute("data-classroom-complete")) {
      const progress = localLesson(course, lesson);
      if (!progress.linkedCardIds && !exercisesDone(lesson, progress)) {
        const status = view.querySelector(".lesson-save-status");
        status.hidden = false;
        status.textContent = incompleteLessonMessage();
        status.scrollIntoView({block:"nearest"});
        return;
      }
      const cardIds = course.language === "fr" && lesson.id === "10" ? [] : boundCardIds(lesson);
      const valid = new Set(cardIds).size === cardIds.length &&
        cardIds.every(id => builtInById.get(id)?.language === course.language);
      if (valid && completeClassroomLesson(lessonKey(course, lesson), cardIds)) {
        navigateLesson(lesson.id, true);
      } else {
        const status = view.querySelector(".lesson-save-status");
        status.hidden = false;
        status.textContent = valid ? t("暂时无法保存进度，请重试。","Could not save your progress. Try again.") : t("暂时无法匹配课堂词卡，请刷新后重试。","Could not match the lesson cards. Refresh and try again.");
      }
    } else if (lesson && classroomQuestion) {
      const id = lessonKey(course, lesson);
      const now = Date.now();
      const question = lesson.exercises.find(item => item.id === classroomQuestion);
      const choice = Number(classroomChoice);
      if (!question?.options[choice]) return;
      const answer = question.options[question.answer][course.language];
      const pronunciation = question.pronunciation ??
        (answer?.startsWith("€") ? question.listening ?? answer : answer ?? question.listening);
      if(lesson.id==="10" && question.numberTask){
        numberAnswers[question.id]={choice,at:now};
      } else {
        const saved=state.classroomProgress[id]??{};
        state.classroomProgress[id]={...saved,answers:{...saved.answers,[question.id]:{choice,at:now}}};
      }
      save();
      render();
      const selector = `[data-classroom-question="${classroomQuestion}"][data-classroom-choice="${classroomChoice}"]`;
      const selected = view.querySelector(selector);
      selected?.focus({ preventScroll: true });
      if (pronunciation && selected) speakText(pronunciation, course.language, selected, 1);
    }
  });

  window.addEventListener("pagehide", stopDialogue);
  return { trainingCard, open, renderPage, stopDialogue };
}
