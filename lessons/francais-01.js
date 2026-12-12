const frenchLessonCards = [
  {
    "id": "fr-classroom-l01-01",
    "term": "Bonjour !",
    "en": "Hello!",
    "zh": "你好！/ 您好！",
    "language": "fr",
    "level": "Pre-A1",
    "source": "课堂词汇",
    "pos": "interjection",
    "ipa": "bɔ̃.ʒuʁ",
    "sentence": "___, Bernard !",
    "clozeAnswer": "Bonjour",
    "exampleEn": "Hello, Bernard!",
    "exampleZh": "您好，Bernard！",
    "note": ""
  },
  {
    "id": "fr-classroom-l01-02",
    "term": "Salut !",
    "en": "Hi!",
    "zh": "嗨！",
    "language": "fr",
    "level": "Pre-A1",
    "source": "课堂词汇",
    "pos": "interjection",
    "ipa": "sa.ly",
    "sentence": "___, Camille !",
    "clozeAnswer": "Salut",
    "exampleEn": "Hi, Camille!",
    "exampleZh": "嗨，Camille！",
    "note": ""
  },
  {
    "id": "fr-classroom-l01-03",
    "term": "Je m'appelle…",
    "en": "My name is…",
    "zh": "我叫……",
    "language": "fr",
    "level": "Pre-A1",
    "source": "课堂词汇",
    "pos": "phrase",
    "ipa": "ʒə ma.pɛl",
    "sentence": "___ Bernard.",
    "clozeAnswer": "Je m'appelle",
    "exampleEn": "My name is Bernard.",
    "exampleZh": "我叫 Bernard。",
    "note": ""
  },
  {
    "id": "fr-classroom-l01-04",
    "term": "Je suis…",
    "en": "I am…",
    "zh": "我是……",
    "language": "fr",
    "level": "Pre-A1",
    "source": "课堂词汇",
    "pos": "phrase",
    "ipa": "ʒə sɥi",
    "sentence": "___ Anna.",
    "clozeAnswer": "Je suis",
    "exampleEn": "I'm Anna.",
    "exampleZh": "我是 Anna。",
    "note": ""
  },
  {
    "id": "fr-classroom-l01-05",
    "term": "Ça va ?",
    "en": "How are you?",
    "zh": "你好吗？",
    "language": "fr",
    "level": "Pre-A1",
    "source": "课堂词汇",
    "pos": "phrase",
    "ipa": "sa va",
    "sentence": "___, Anna ?",
    "clozeAnswer": "Ça va",
    "exampleEn": "How are you, Anna?",
    "exampleZh": "Anna，你好吗？",
    "note": ""
  },
  {
    "id": "fr-classroom-l01-06",
    "term": "Merci.",
    "en": "Thank you.",
    "zh": "谢谢。",
    "language": "fr",
    "level": "Pre-A1",
    "source": "课堂词汇",
    "pos": "interjection",
    "ipa": "mɛʁ.si",
    "sentence": "Ça va, ___ !",
    "clozeAnswer": "merci",
    "exampleEn": "I'm fine, thanks!",
    "exampleZh": "我很好，谢谢！",
    "note": ""
  }
];
const frenchCourse = {
  "id": "francais-de-zero",
  "language": "fr",
  "title": {
    "fr": "Français de zéro",
    "zh": "法语零基础课堂",
    "en": "French from scratch"
  },
  "level": "Pre-A1",
  "totalLessons": 1,
  "lessons": [
    {
      "id": "01",
      "title": "Bonjour !",
      "topic": {
        "zh": "问候与自我介绍",
        "en": "Greetings and introductions"
      },
      "minutes": "10–15",
      "timingNote": "",
      "objective": {
        "en": "I can greet a neighbour or a friend, introduce myself in two simple ways, and ask and answer how someone is.",
        "zh": "我能问候邻居或朋友，用两种简单方式介绍自己，并询问、回应对方的近况。"
      },
      "scene": {
        "en": "Anna arrives at her new apartment in Lyon. At the entrance, she meets Bernard, a neighbour who runs the local bakery. Upstairs, she meets her roommate Camille.",
        "zh": "Anna 来到里昂的新住所。在楼门口，她遇见了经营街区面包店的邻居 Bernard。上楼后，她见到了室友 Camille。"
      },
      "readings": [
        {
          "id": "entrance",
          "type": "dialogue",
          "audio": "assets/french_lesson_01_dialogue_a.mp3",
          "title": "À l'entrée",
          "zh": "在楼门口",
          "en": "At the entrance",
          "lines": [
            {
              "speaker": "Bernard",
              "fr": "Bonjour !",
              "en": "Hello!",
              "zh": "您好！"
            },
            {
              "speaker": "Anna",
              "fr": "Bonjour !",
              "en": "Hello!",
              "zh": "您好！"
            },
            {
              "speaker": "Bernard",
              "fr": "Vous habitez ici ?",
              "en": "Do you live here?",
              "zh": "您住在这里吗？"
            },
            {
              "speaker": "Anna",
              "fr": "Oui, et vous ?",
              "en": "Yes, and you?",
              "zh": "是的，您呢？"
            },
            {
              "speaker": "Bernard",
              "fr": "Moi aussi. Je m'appelle Bernard.",
              "en": "Me too. My name is Bernard.",
              "zh": "我也是。我叫 Bernard。"
            },
            {
              "speaker": "Anna",
              "fr": "Je suis Anna. Enchantée !",
              "en": "I'm Anna. Nice to meet you!",
              "zh": "我是 Anna。很高兴认识您！"
            },
            {
              "speaker": "Bernard",
              "fr": "Enchanté !",
              "en": "Nice to meet you!",
              "zh": "很高兴认识您！"
            }
          ]
        },
        {
          "id": "upstairs",
          "type": "dialogue",
          "audio": "assets/french_lesson_01_dialogue_b.mp3",
          "title": "À l'étage",
          "zh": "在楼上",
          "en": "Upstairs",
          "lines": [
            {
              "speaker": "Anna",
              "fr": "Salut, Camille !",
              "en": "Hi, Camille!",
              "zh": "嗨，Camille！"
            },
            {
              "speaker": "Camille",
              "fr": "Salut, Anna !",
              "en": "Hi, Anna!",
              "zh": "嗨，Anna！"
            },
            {
              "speaker": "Camille",
              "fr": "Ça va ?",
              "en": "How are you?",
              "zh": "你好吗？"
            },
            {
              "speaker": "Anna",
              "fr": "Ça va, merci !",
              "en": "I'm fine, thanks!",
              "zh": "我很好，谢谢！"
            }
          ]
        }
      ],
      "vocabulary": [
        {
          "fr": "Bonjour !",
          "en": "Hello!",
          "zh": "你好！/ 您好！",
          "cardId": "fr-classroom-l01-01"
        },
        {
          "fr": "Salut !",
          "en": "Hi!",
          "zh": "嗨！",
          "cardId": "fr-classroom-l01-02"
        },
        {
          "fr": "Je m'appelle…",
          "en": "My name is…",
          "zh": "我叫……",
          "cardId": "fr-classroom-l01-03"
        },
        {
          "fr": "Je suis…",
          "en": "I am…",
          "zh": "我是……",
          "cardId": "fr-classroom-l01-04"
        },
        {
          "fr": "Ça va ?",
          "en": "How are you?",
          "zh": "你好吗？",
          "cardId": "fr-classroom-l01-05"
        },
        {
          "fr": "Merci.",
          "en": "Thank you.",
          "zh": "谢谢。",
          "cardId": "fr-classroom-l01-06"
        }
      ],
      "phonetics": {
        "en": "Listen to the first syllable of bonjour. The vowel is nasal: air passes through both the mouth and the nose. Round your lips gently, and do not add a separate n or ng sound. Listen and repeat bonjour. You do not need to perfect the French r today.",
        "zh": "听 bonjour 的第一个音节。这个元音是鼻化元音，气流同时通过口腔和鼻腔。嘴唇略微收圆，不要在元音后另加 n 或 ng 的辅音。先听再模仿 bonjour，今天不要求把法语 r 发得完美。"
      },
      "grammar": {
        "en": "Bonjour is a general daytime greeting. Salut is informal. Use vous to address someone politely and tu with one person you are on familiar terms with.",
        "zh": "Bonjour 是白天通用的问候语，Salut 更适合熟人。vous 用于礼貌称呼，tu 用于熟悉的单个人。"
      },
      "exercises": [
        {
          "id": "q1",
          "question": {
            "en": "You meet a neighbour for the first time during the day. What is the safest greeting?",
            "zh": "白天第一次见到邻居，哪句问候最稳妥？"
          },
          "options": [
            {
              "fr": "Salut !"
            },
            {
              "fr": "Bonjour !"
            },
            {
              "fr": "Merci."
            }
          ],
          "answer": 1,
          "feedback": {
            "en": "Bonjour is a polite, everyday daytime greeting.",
            "zh": "Bonjour 是白天通用的礼貌问候。"
          }
        },
        {
          "id": "q2",
          "question": {
            "en": "Which expression is an informal greeting for a friend?",
            "zh": "哪句适合非正式地问候朋友？"
          },
          "options": [
            {
              "fr": "Ça va ?"
            },
            {
              "fr": "Merci."
            },
            {
              "fr": "Salut !"
            }
          ],
          "answer": 2,
          "feedback": {
            "en": "Salut means hi in informal situations.",
            "zh": "Salut 是非正式的“嗨”。Ça va ? 则是询问近况。"
          }
        },
        {
          "id": "q3",
          "question": {
            "en": "What did you hear?",
            "zh": "你听到的句子是什么意思？"
          },
          "options": [
            {
              "en": "My name is Bernard.",
              "zh": "我叫 Bernard。"
            },
            {
              "en": "Hello, Bernard!",
              "zh": "你好，Bernard！"
            },
            {
              "en": "Thank you, Bernard.",
              "zh": "谢谢你，Bernard。"
            }
          ],
          "answer": 0,
          "feedback": {
            "en": "Je m'appelle introduces your name.",
            "zh": "Je m'appelle 用于介绍姓名。"
          },
          "listening": "Je m'appelle Bernard."
        },
        {
          "id": "q4",
          "question": {
            "en": "Which sentence means “I'm Anna”?",
            "zh": "哪句表示“我是 Anna”？"
          },
          "options": [
            {
              "fr": "Salut, Anna !"
            },
            {
              "fr": "Je suis Anna."
            },
            {
              "fr": "Merci, Anna."
            }
          ],
          "answer": 1,
          "feedback": {
            "en": "Je suis + your name is another way to introduce yourself.",
            "zh": "Je suis + 姓名是另一种自我介绍方式。"
          }
        },
        {
          "id": "q5",
          "question": {
            "en": "You want to ask a friend how they are. What do you say?",
            "zh": "想问朋友近况，你应该怎么说？"
          },
          "options": [
            {
              "fr": "Ça va ?"
            },
            {
              "fr": "Merci."
            },
            {
              "fr": "Je suis Anna."
            }
          ],
          "answer": 0,
          "feedback": {
            "en": "Ça va ? asks how someone is.",
            "zh": "Ça va ? 用来询问对方近况。"
          }
        },
        {
          "id": "q6",
          "question": {
            "en": "What did you hear?",
            "zh": "你听到的句子是什么意思？"
          },
          "options": [
            {
              "en": "Hi, Anna!",
              "zh": "嗨，Anna！"
            },
            {
              "en": "My name is Anna.",
              "zh": "我叫 Anna。"
            },
            {
              "en": "I'm fine, thanks!",
              "zh": "我很好，谢谢！"
            }
          ],
          "answer": 2,
          "feedback": {
            "en": "Ça va, merci ! is a positive reply to Ça va ?",
            "zh": "Ça va, merci ! 是对 Ça va ? 的肯定回答。"
          },
          "listening": "Ça va, merci !"
        }
      ],
      "speaking": [
        {
          "en": "Imagine you meet a new neighbour. Say hello and introduce yourself using both expressions, one at a time. Then greet a friend and practise asking and answering how they are.",
          "zh": "想象你遇到一位新邻居。先问好，再分别用两种方式介绍自己的名字。然后问候朋友，练习询问和回答近况。"
        },
        {
          "en": "Replace Anna with your own name. Practise each introduction separately; you only need one when introducing yourself.",
          "zh": "可把 Anna 换成自己的名字。两种介绍方式分别练习，实际自我介绍时只需选择一种。"
        }
      ],
      "demo": [
        "Bonjour !",
        "Je m'appelle Anna.",
        "Je suis Anna.",
        "Salut !",
        "Ça va ?",
        "Ça va, merci !"
      ]
    }
  ]
};

// Reuse classroom event delegation, history and speech controls.
function renderFrenchLesson(lesson, progress, completed, audioButton, dialogueControl) {
  const locale = state.meaningLocale === "en" ? "en" : "zh";
  const t = (zh, en) => locale === "en" ? en : zh;
  const tr = item => escapeHtml(item.fr || item[locale]);
  const paragraph = item => `<p>${tr(item)}</p>`;
  const panel = (title, body, extra = "") => `<section class="card fr-panel ${extra}"><h2>${title}</h2>${body}</section>`;
  const rows = items => `<ul class="lesson-lines">${items.map(item => `<li class="lesson-line${item.speaker === "Anna" ? " reply" : ""}">
    <div>${item.speaker ? `<small class="lesson-speaker">${item.speaker}</small>` : ""}
    <p lang="fr">${escapeHtml(item.fr)}</p>
    ${item[locale] ? `<p class="muted lesson-translation">${escapeHtml(item[locale])}</p>` : ""}</div>
    ${audioButton(item.say || item.fr)}</li>`).join("")}</ul>`;
  const words = lesson.vocabulary.map((word,i) => ({...word, say: [,, "Je m'appelle Bernard.", "Je suis Anna."][i]}));
  const back = `<button class="classroom-back" data-classroom-catalog>‹ ${t("返回课程","Lessons")}</button>`;
  if (completed) {
    const linked = words.filter(w => state.history[w.cardId]).length;
    return `<section class="card hero classroom-hero"><h1 tabindex="-1">Bravo !</h1>
      <p>${t("第一课已完成","Lesson 01 complete")} · ${linked} / 6 ${t("已加入复习","in review")}</p></section>
      ${panel(t("核心表达","Key words"),rows(words))}${back}`;
  }
  const dialogue = lesson.readings.map(scene => {
    const {icon} = dialogueControl(scene.id);
    const label = icon === "⏸" ? t("暂停对话","Pause dialogue") : t("播放完整对话","Play full dialogue");
    return `<section class="card">
      <div class="lesson-reading-header">
        <h2><span lang="fr">${escapeHtml(scene.title)}</span> · ${tr(scene)}</h2>
        <button type="button" class="lesson-play dialogue-play" data-classroom-dialogue="${scene.id}" aria-label="${label} · ${escapeHtml(scene.title)}"><span aria-hidden="true">${icon}</span></button>
      </div>
      ${rows(scene.lines)}
    </section>`;
  }).join("");
  const quiz = lesson.exercises.map((q,i) => {
    const choice = progress.answers?.[q.id]?.choice;
    const answered = choice !== undefined;
    const ok = choice === q.answer;
    return `<fieldset class="lesson-question"><legend>Q${i+1}. ${tr(q.question)}</legend>
      ${q.listening ? `<button class="lesson-play" data-classroom-listen="${q.id}">▶ ${t("播放","Play")}</button>` : ""}
      <div class="lesson-options">${q.options.map((o,j) => `<button data-classroom-question="${q.id}" data-classroom-choice="${j}" aria-pressed="${j===choice}" class="${answered && j===q.answer ? "correct" : j===choice ? "incorrect" : ""}">${tr(o)}</button>`).join("")}</div>
      ${answered ? `<div class="lesson-feedback" role="status"><strong class="${ok ? "" : "lesson-retry"}">${ok ? t("答对了！","Correct!") : t("再试试。","Not quite.")}</strong>
      ${ok ? "" : `<p>${t("正确答案","Correct answer")} · ${tr(q.options[q.answer])}</p>`}
      ${q.listening ? `<p lang="fr">${escapeHtml(q.listening)}</p>` : ""}${paragraph(q.feedback)}</div>` : ""}
    </fieldset>`;
  }).join("");
  return `<article class="classroom-lesson">${back}
    <section class="card hero classroom-hero"><h1 tabindex="-1">Lesson 01 — Bonjour !</h1>
    <p class="lesson-meta">Français de zéro · Pre-A1 · 10–15 min</p>
    <h2>${t("学习目标","Learning objective")}</h2>${paragraph(lesson.objective)}
    <p class="muted lesson-translation">${tr(lesson.scene)}</p></section>
    <div role="group" aria-label="${t("对话","Dialogue")}">${dialogue}</div>
    ${panel(t("核心表达","Key words"),rows(words))}
    ${panel(t("微语法","Mini grammar"),`<h3>${t("正式与非正式","Formal &amp; informal")}</h3>
      <table><thead><tr><th>${t("礼貌","Formal")}</th><th>${t("非正式","Informal")}</th></tr></thead>
      <tbody><tr><td>Bonjour !</td><td>Salut !</td></tr><tr><td>vous</td><td>tu</td></tr></tbody></table>
      <details class="unit-hint"><summary>${t("语法说明","Grammar notes")}</summary>${paragraph(lesson.grammar)}</details>`, "fr-grammar")}
    ${panel(t("随堂练习","Quick practice"),quiz)}
    ${panel(t("开口说","Say it out loud"),`${paragraph(lesson.speaking[0])}<details class="unit-hint"><summary>${t("示范","Example")}</summary>
      ${rows(lesson.demo.map(fr => ({fr})))}${paragraph(lesson.speaking[1])}</details>`)}
    <details class="card fr-phonetics">
      <summary><h2>${t("发音小课堂","Mini phonetics")}</h2></summary>
      <h3>/ɔ̃/</h3>${paragraph(lesson.phonetics)}${rows([{fr:"bonjour"}])}
    </details>
    <button class="primary wide" data-classroom-complete>${t("完成本课","Complete lesson")}</button>
    <p class="lesson-save-status" role="status" hidden></p></article>`;
}
