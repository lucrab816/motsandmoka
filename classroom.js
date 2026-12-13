function createClassroom(view) {
  const sources = {
    fr: { title: "Français de zéro", subtitle: "法语零基础课堂" },
    it: { title: "Italiano da zero", subtitle: "零基础迷你课堂", file: "lessons/italiano-da-zero.json?v=19" }
  };
  const ui = {
    back: "返回课程", training: "返回训练中心", completed: "Completed", available: "Start lesson",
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
    return text.split(/\n/).filter(line => {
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
      <p class="muted">${escapeHtml(source.subtitle)} · Pre-A1</p>
      <button type="button" class="primary wide" data-page="classroom">进入迷你课堂</button>
    </section>` : "";
  }

  function translatedLines(item) {
    return ["en", "zh"].filter(language => item[language]).map(language =>
      `<p class="muted lesson-translation" lang="${language}">${escapeHtml(item[language])}</p>`).join("");
  }

  function inlineTranslation(item) {
    const text = ["en", "zh"].filter(language => item[language]).map(language =>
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
            <span lang="zh">${escapeHtml(lesson.topic.zh)}</span></small>
        </button></li>`;
      }
      return `<li><button type="button" class="card lesson-link" data-classroom-lesson="${id}">
        <span><strong>Lesson ${id} — <span lang="${lang}">${escapeHtml(lesson.title)}</span></strong>
        <small lang="en">${escapeHtml(lesson.topic.en)} · ${escapeHtml(lesson.minutes)} ${ui.minutes}${escapeHtml(lesson.timingNote)}</small>
        <small lang="zh">${escapeHtml(lesson.topic.zh)}</small></span>
        <span class="lesson-status">${completed ? "✓ " + ui.completed : ui.available}</span>
      </button></li>`;
    }).join("");
    return `<button type="button" class="classroom-back" data-page="training">${ui.training}</button>
    <section class="card hero classroom-hero">
      <h1 lang="${lang}" tabindex="-1">${escapeHtml(course.title[course.language])}</h1>
      <p><span lang="en">${escapeHtml(course.title.en)}</span> · <span lang="zh">${escapeHtml(course.title.zh)}</span> · ${escapeHtml(course.level)}</p>
      <p class="muted">${completedCount(course)} / ${course.totalLessons} ${ui.progress}</p>
    </section>
    <ol class="lesson-list${lang === "fr" ? " fr-catalog" : ""}" aria-label="Lessons · 课程目录">${cards}</ol>`;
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
      label: playing ? "暂停对话" : "播放完整对话",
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
    status.textContent = "无法播放对话音频，请重试。";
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
        <legend>Q${index + 1}. <span lang="en">${escapeHtml(item.question.en)}</span><span lang="zh" class="muted lesson-quiz-translation">${escapeHtml(item.question.zh)}</span>
        </legend>
        ${item.question[course.language] ? `<p lang="${course.language}">${escapeHtml(item.question[course.language])}</p>` : ""}
        ${item.context ? lessonText(item.context) : ""}
        ${item.listening ? `<div><button type="button" class="lesson-play" data-classroom-listen="${escapeHtml(item.id)}" aria-label="播放听力题">▶ Play</button></div>` : ""}
        <div class="lesson-options">${item.options.map((option, choice) => {
          const language = option[course.language] ? course.language : "en";
          const result = picked !== undefined && choice === item.answer ? "correct" : choice === picked ? "incorrect" : "";
          return `<button type="button" data-classroom-question="${escapeHtml(item.id)}" data-classroom-choice="${choice}"
            aria-pressed="${choice === picked}" class="${result}">
            <span lang="${language}">${escapeHtml(option[language])}</span>
            ${option.en && option.zh ? `<span lang="zh" class="muted lesson-quiz-translation">${escapeHtml(option.zh)}</span>` : ""}

          </button>`;
        }).join("")}</div>
        ${picked === undefined ? "" : `<div class="lesson-feedback" role="status">
          <strong${picked === item.answer ? "" : ' class="lesson-retry"'}><span lang="en">${picked === item.answer ? ui.correct : ui.retry}</span> · <span lang="zh">${picked === item.answer ? "答对了" : "再试一次"}</span></strong>
          ${picked === item.answer && !item.listening ? "" : `<p><span lang="en">Correct answer</span> · <span lang="zh">正确答案</span> <strong lang="${answerLanguage}">${escapeHtml(correctOption[answerLanguage])}</strong></p>`}
          ${item.listening ? `<p lang="${course.language}">${escapeHtml(item.listening)}</p>` : ""}
          ${translatedLines(item.feedback)}
        </div>`}
      </fieldset>`;
    }).join("");
  }

  const incompleteLessonMessage = "Answer all questions to complete the lesson. · 完成所有随堂题后即可结课。";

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
        <h2>${escapeHtml(reading.title || (isDialogue ? ui.dialogue : ui.passage))}</h2>
        <button type="button" class="lesson-play dialogue-play" data-classroom-dialogue="${escapeHtml(reading.id)}" aria-label="${label}"><span aria-hidden="true">${icon}</span></button>
      </div>
      ${lines(reading.lines, language, {speakerStyle:isDialogue,messageStyle:reading.format === "messages",speakerIcons:reading.speakerIcons})}
      ${lessonText(reading.notes)}
    </section>`;
  }

  function speakingBlock(lesson, language) {
    if (!lesson.speaking && !lesson.speakingText) return "";
    if (!lesson.speakingText) return `<section class="card"><h2>${ui.speaking}</h2>${translatedLines(ui.repeat)}
      ${lines(lesson.speaking, language)}</section>`;
    return `<section class="card"><h2>${ui.speaking}</h2><div class="muted lesson-translation">${lessonText(lesson.speakingText)}</div>
      ${lesson.models.length ? `<details><summary>Show model · 揭示示范</summary>
        ${lines(lesson.models.map(model => typeof model === "string" ? {[language]: model.slice(model.indexOf("：") + 1)} : model), language)}
      </details>` : ""}
      ${lesson.speakingTasks.map(task => `<div class="lesson-role-task">
        <h3>${escapeHtml(task.task)}</h3>
        ${task.prompt.startsWith("（") ? `<p>${escapeHtml(task.prompt)}</p>` : audioButton(task.prompt, "播放搭档台词")}
        <details><summary>Show model · 揭示示范</summary>${lines([{[language]: task.model}], language, {showTranslations:false})}</details>
      </div>`).join("")}
    </section>`;
  }

  function grammarSections(text) {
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
    return `<div class="lesson-grammar-language" lang="en">${lessonText(groups.en.join("\n"), {subheadings:true})}${lessonText(shared.join("\n"))}</div>
      <div class="lesson-grammar-language muted lesson-translation" lang="zh">${lessonText(groups.zh.join("\n"), {subheadings:true})}</div>`;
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
        <p class="lesson-meta"><span lang="en">${escapeHtml(lesson.topic.en)}</span> · <span lang="zh">${escapeHtml(lesson.topic.zh)}</span> · ${escapeHtml(lesson.level || course.level)} · ${escapeHtml(lesson.minutes)} ${ui.minutes}${escapeHtml(lesson.timingNote)}</p>
        ${lesson.cover ? `<img class="lesson-cover" src="${escapeHtml(lesson.cover)}" alt="${escapeHtml(lesson.coverAlt.en + " " + lesson.coverAlt.zh)}" ${lesson.coverWidth && lesson.coverHeight ? `width="${escapeHtml(lesson.coverWidth)}" height="${escapeHtml(lesson.coverHeight)}"` : ""}>` : ""}
        ${lesson.objective ? `<h2>Learning objective · 学习目标</h2>${translatedLines(lesson.objective)}` : ""}
        ${hasMessageDialogue ? lessonText(lesson.scene) : ""}
      </section>
      ${lesson.scene && !hasMessageDialogue ? `<section class="card">${lesson.warmUp ? `<h2>Warm-up · 热身</h2>${lessonText(lesson.warmUp)}` : ""}${lessonText(lesson.scene)}</section>` : ""}
      ${readings.map(reading => readingBlock(reading, language)).join("")}
      ${lesson.vocabulary.length ? `<section class="card"><h2>${ui.vocabulary}</h2>${lines(lesson.vocabulary, language)}
        ${lesson.extraExpressions?.length ? `<h3>Extra expressions · 辅助表达</h3>${lines(lesson.extraExpressions, language)}` : ""}
      </section>` : ""}
      ${classroomNumbers.panel(lesson,(zh,en)=>state.meaningLocale==="en"?en:zh)}
      <section class="card lesson-grammar"><h2>${ui.grammar}</h2>
        ${lesson.grammarText ? grammarSections(lesson.grammarText) : `
        <h3><span lang="en">${escapeHtml(lesson.grammar.title.en)}</span> · <span lang="zh">${escapeHtml(lesson.grammar.title.zh)}</span></h3>
        ${lesson.grammar.body.en.map(text => `<p lang="en">${escapeHtml(text)}</p>`).join("")}
        ${lesson.grammar.body.zh.map(text => `<p lang="zh" class="muted lesson-translation">${escapeHtml(text)}</p>`).join("")}`}
      </section>
      <section class="card"><h2>${ui.quiz}</h2>${lessonText(lesson.preQuiz)}${exercises(lesson.exercises, course, progress)}</section>
      ${speakingBlock(lesson, language)}
      ${lesson.reviewWords?.length || lesson.vocabularyNotes ? `<section class="card"><h2>Review words · 复习核心表达</h2>
        ${lesson.reviewWords?.length ? lines(lesson.reviewWords, language) : ""}${lessonText(lesson.vocabularyNotes)}</section>` : ""}
      ${allLinked ? `<button type="button" class="wide lesson-complete" data-classroom-complete>✓ ${ui.completed} · 查看完成结果</button>`
        : `<button type="button" class="primary wide" data-classroom-complete>${progress.linkedCardIds ? "同步本课词汇" : ui.complete}</button>`}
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
      <p>课堂完成进度 ${completedCount(course)} / ${course.totalLessons}</p>
      <div class="counts"><div><strong>${added}</strong>新增已学词</div><div><strong>${added}</strong>加入复习</div></div>
    </section>
    <section class="card">
      <h2>本课核心表达</h2>
      <ul class="lesson-list lesson-results">${status.map(({ item, learned, added }) => `<li>
        <div><strong lang="${course.language}">${escapeHtml(item[course.language])}</strong>${inlineTranslation(item)}</div>
        <span class="lesson-status">${added ? "本课新增" : learned ? "此前已学" : cardBinding(item) ? "未学" : "待补入词库"}</span>
      </li>`).join("")}</ul>
    </section>
    <button type="button" class="wide" data-classroom-catalog>返回课堂目录</button>
    <button type="button" class="wide review-action" data-study="review">开始复习</button>`;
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
        status.textContent = incompleteLessonMessage;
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
        status.textContent = valid ? "暂时无法保存进度，请重试。" : "暂时无法匹配课堂词卡，请刷新后重试。";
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
