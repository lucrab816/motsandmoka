function createClassroom(view) {
  const sources = {
    it: { title: "Italiano da zero", subtitle: "零基础迷你课堂", file: "lessons/italiano-da-zero.json?v=3" }
  };
  const ui = {
    back: "返回课程", training: "返回训练中心", completed: "Completed", available: "Start lesson",
    progress: "lessons complete", soon: "Coming soon", dialogue: "Dialogue", passage: "Reading",
    vocabulary: "Key words", grammar: "Mini grammar", quiz: "Quick practice", speaking: "Say it out loud",
    repeat: { en: "Listen, pause, then say each line aloud on your own.", zh: "先听一遍，停下来，再试着独立说出每一句。" },
    normal: "Play", slow: "Slow", correct: "Correct", retry: "Try again", complete: "Complete Lesson",
    minutes: "min", failed: "The lessons could not load.", reload: "Try again", loading: "Loading lessons…"
  };

  const courses = new Map();
  let selectedLesson = null;
  let showCompletion = false;

  function open() {
    selectedLesson = null;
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
    return showCompletion && localLesson(course, lesson).linkedCardIds
      ? completionPage(course, lesson) : lessonPage(course, lesson);
  }

  function lessonKey(course, lesson) {
    return course.id + "/" + lesson.id;
  }

  function localLesson(course, lesson) {
    return state.classroomProgress[lessonKey(course, lesson)] ?? {};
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
      return `<li><button type="button" class="card lesson-link" data-classroom-lesson="${id}">
        <span><strong>Lesson ${id} — <span lang="${lang}">${escapeHtml(lesson.title)}</span></strong>
        <small lang="en">${escapeHtml(lesson.topic.en)} · ${escapeHtml(lesson.minutes)} ${ui.minutes}</small>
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
    <ol class="lesson-list" aria-label="Lessons · 课程目录">${cards}</ol>`;
  }

  function audioButtons(text) {
    return `<div class="lesson-audio">
      <button type="button" data-classroom-say="${escapeHtml(text)}" data-classroom-rate="1"
        aria-label="${ui.normal}: ${escapeHtml(text)}" lang="en"><span aria-hidden="true">▶</span> ${ui.normal}</button>
      <button type="button" data-classroom-say="${escapeHtml(text)}" data-classroom-rate="0.65"
        aria-label="${ui.slow}: ${escapeHtml(text)}" lang="en">${ui.slow}</button>
    </div>`;
  }

  function lines(items, language, { speakerStyle = false, speakerIcons = {}, showTranslations = true } = {}) {
    return `<ul class="lesson-lines">${items.map((item, index) => `<li class="lesson-line${speakerStyle && index % 2 ? " reply" : ""}">
      <div>
        ${item.speaker ? `<small class="lesson-speaker"><span aria-hidden="true">${escapeHtml(speakerIcons[item.speaker])}</span>${escapeHtml(item.speaker)}</small>` : ""}
        <p lang="${language}">${escapeHtml(item[language])}</p>
        ${showTranslations ? inlineTranslation(item) : ""}
      </div>
      ${audioButtons(item[language])}
    </li>`).join("")}</ul>`;
  }

  function exercises(items, course, progress) {
    return items.map((item, index) => {
      const picked = progress.answers?.[item.id]?.choice;
      const correctOption = item.options[item.answer];
      const answerLanguage = correctOption[course.language] ? course.language : "en";
      return `<fieldset class="lesson-question">
        <legend>Q${index + 1}. <span lang="en">${escapeHtml(item.question.en)}</span>
          <span lang="zh" class="muted lesson-quiz-translation">${escapeHtml(item.question.zh)}</span>
        </legend>
        ${item.question[course.language] ? `<p lang="${course.language}">${escapeHtml(item.question[course.language])}</p>` : ""}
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
          <strong><span lang="en">${picked === item.answer ? ui.correct : ui.retry}</span> · <span lang="zh">${picked === item.answer ? "答对了" : "再试一次"}</span></strong>
          ${picked === item.answer ? "" : `<p><span lang="en">Correct answer</span> · <span lang="zh">正确答案</span> <strong lang="${answerLanguage}">${escapeHtml(correctOption[answerLanguage])}</strong></p>`}
          <p lang="en" class="lesson-translation">${escapeHtml(item.feedback.en)}</p>
          <p lang="zh" class="muted lesson-translation">${escapeHtml(item.feedback.zh)}</p>
        </div>`}
      </fieldset>`;
    }).join("");
  }

  function exercisesDone(lesson, progress) {
    return lesson.exercises.every(item => item.options[progress.answers?.[item.id]?.choice]);
  }

  function boundCardIds(lesson) {
    return lesson.vocabulary.map(item => item.cardId).filter(Boolean);
  }

  function lessonPage(course, lesson) {
    const progress = localLesson(course, lesson);
    const allLinked = progress.linkedCardIds && boundCardIds(lesson).every(id => progress.linkedCardIds.includes(id));
    const canComplete = exercisesDone(lesson, progress);
    const language = escapeHtml(course.language);
    return `<article class="classroom-lesson">
      <button type="button" class="classroom-back" data-classroom-catalog>${ui.back}</button>
      <section class="card hero classroom-hero">
        <h1 tabindex="-1">Lesson ${escapeHtml(lesson.id)} — <span lang="${language}">${escapeHtml(lesson.title)}</span></h1>
        <p class="lesson-meta"><span lang="en">${escapeHtml(lesson.topic.en)}</span> · <span lang="zh">${escapeHtml(lesson.topic.zh)}</span> · ${escapeHtml(course.level)} · ${escapeHtml(lesson.minutes)} ${ui.minutes}</p>
        <img class="lesson-cover" src="${escapeHtml(lesson.cover)}" alt="${escapeHtml(lesson.coverAlt.en + " " + lesson.coverAlt.zh)}" width="${escapeHtml(lesson.coverWidth)}" height="${escapeHtml(lesson.coverHeight)}">
      </section>
      <section class="card"><h2>${lesson.reading.type === "dialogue" ? ui.dialogue : ui.passage}</h2>
        ${lines(lesson.reading.lines, language, { speakerStyle: lesson.reading.type === "dialogue", speakerIcons: lesson.reading.speakerIcons })}
      </section>
      <section class="card"><h2>${ui.vocabulary}</h2>${lines(lesson.vocabulary, language)}
        ${lesson.extraExpressions?.length ? `<h3>Extra expressions · 辅助表达</h3>${lines(lesson.extraExpressions, language)}` : ""}
      </section>
      <section class="card lesson-grammar"><h2>${ui.grammar}</h2>
        <h3><span lang="en">${escapeHtml(lesson.grammar.title.en)}</span> · <span lang="zh">${escapeHtml(lesson.grammar.title.zh)}</span></h3>
        ${lesson.grammar.body.en.map(text => `<p lang="en">${escapeHtml(text)}</p>`).join("")}
        ${lesson.grammar.body.zh.map(text => `<p lang="zh" class="muted lesson-translation">${escapeHtml(text)}</p>`).join("")}
      </section>
      <section class="card"><h2>${ui.quiz}</h2>${exercises(lesson.exercises, course, progress)}</section>
      <section class="card"><h2>${ui.speaking}</h2>${translatedLines(ui.repeat)}
        ${lines(lesson.speaking, language, { showTranslations: false })}
      </section>
      ${allLinked ? `<button type="button" class="wide lesson-complete" data-classroom-complete>✓ ${ui.completed} · 查看完成结果</button>`
        : `${canComplete ? "" : '<p class="muted lesson-translation">Answer all questions to complete the lesson. · 完成所有随堂题后即可结课。</p>'}
          <button type="button" class="primary wide" data-classroom-complete ${canComplete ? "" : "disabled"}>${progress.linkedCardIds ? "同步本课词汇" : ui.complete}</button>`}
      <p role="status" class="lesson-save-status" hidden></p>
    </article>`;
  }

  function completionPage(course, lesson) {
    const id = lessonKey(course, lesson);
    const status = lesson.vocabulary.map(item => {
      const progress = state.history[item.cardId];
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
        <span class="lesson-status">${added ? "本课新增" : learned ? "此前已学" : item.cardId ? "未学" : "待补入词库"}</span>
      </li>`).join("")}</ul>
    </section>
    <button type="button" class="wide" data-classroom-catalog>返回课堂目录</button>
    <button type="button" class="wide review-action" data-study="review">开始复习</button>`;
  }

  function navigateLesson(id, completion = false) {
    selectedLesson = id;
    showCompletion = completion;
    window.speechSynthesis?.cancel();
    render();
    view.querySelector("h1")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  view.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || page !== "classroom") return;
    const { classroomLesson, classroomSay, classroomRate, classroomQuestion, classroomChoice } = button.dataset;
    const course = courses.get(state.language)?.course;
    const lesson = course?.lessons.find(item => item.id === selectedLesson);
    if (button.hasAttribute("data-classroom-reload")) {
      courses.delete(state.language);
      render();
    } else if (button.hasAttribute("data-classroom-catalog")) {
      navigateLesson(null);
    } else if (classroomLesson && course?.lessons.some(item => item.id === classroomLesson)) {
      navigateLesson(classroomLesson);
    } else if (lesson && classroomSay) {
      speakText(classroomSay, course.language, button, Number(classroomRate));
    } else if (lesson && button.hasAttribute("data-classroom-complete")) {
      const progress = localLesson(course, lesson);
      if (!progress.linkedCardIds && !exercisesDone(lesson, progress)) return;
      const cardIds = boundCardIds(lesson);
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
      const previous = localLesson(course, lesson);
      const now = Date.now();
      const question = lesson.exercises.find(item => item.id === classroomQuestion);
      const choice = Number(classroomChoice);
      if (!question?.options[choice]) return;
      const pronunciation = question.pronunciation ?? question.options[question.answer][course.language];
      state.classroomProgress[id] = { ...previous, answers: { ...previous.answers, [question.id]: { choice, at: now } } };
      save();
      render();
      const selector = `[data-classroom-question="${classroomQuestion}"][data-classroom-choice="${classroomChoice}"]`;
      const selected = view.querySelector(selector);
      selected?.focus({ preventScroll: true });
      if (pronunciation && selected) speakText(pronunciation, course.language, selected, 1);
    }
  });

  return { trainingCard, open, renderPage };
}
