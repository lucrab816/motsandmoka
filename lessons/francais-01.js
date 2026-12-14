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
        "en": "Anna arrives at her new apartment in Lyon. At the entrance, she meets her neighbour Bernard. Upstairs, she meets her roommate Camille.",
        "zh": "Anna 来到里昂的新住所。在楼门口，她遇见了邻居 Bernard。上楼后，她见到了室友 Camille。"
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
frenchCourse.lessons.push(...[
  {
    "id": "02",
    "title": "Tu viens d'où ?",
    "topic": {
      "en": "At the studio",
      "zh": "在工作室"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can ask someone's name and where they come from, and introduce myself.",
      "zh": "我能询问姓名和来源，并简单介绍自己。"
    },
    "scene": {
      "en": "Anna meets her new colleague Thomas, a photographer, at the studio.",
      "zh": "Anna 在工作室遇见新同事、摄影师 Thomas。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "Au studio",
        "en": "At the studio",
        "zh": "在工作室",
        "lines": [
          {
            "fr": "Salut ! Comment tu t'appelles ?",
            "en": "Hi! What's your name?",
            "zh": "嗨！你叫什么名字？",
            "speaker": "Thomas"
          },
          {
            "fr": "Je m'appelle Anna. Et toi ?",
            "en": "My name is Anna. And you?",
            "zh": "我叫 Anna。你呢？",
            "speaker": "Anna"
          },
          {
            "fr": "Je m'appelle Thomas. Enchanté !",
            "en": "My name is Thomas. Nice to meet you!",
            "zh": "我叫 Thomas。很高兴认识你！",
            "speaker": "Thomas"
          },
          {
            "fr": "Enchantée !",
            "en": "Nice to meet you!",
            "zh": "很高兴认识你！",
            "speaker": "Anna"
          },
          {
            "fr": "Tu viens d'où ?",
            "en": "Where are you from?",
            "zh": "你来自哪里？",
            "speaker": "Thomas"
          },
          {
            "fr": "Je viens de Chine. Et toi ?",
            "en": "I'm from China. And you?",
            "zh": "我来自中国。你呢？",
            "speaker": "Anna"
          },
          {
            "fr": "Je suis français. Tu habites à Lyon ?",
            "en": "I'm French. Do you live in Lyon?",
            "zh": "我是法国人。你住在里昂吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Oui. Je suis illustratrice. Et toi ?",
            "en": "Yes. I'm an illustrator. And you?",
            "zh": "是的。我是插画师。你呢？",
            "speaker": "Anna"
          },
          {
            "fr": "Je suis photographe.",
            "en": "I'm a photographer.",
            "zh": "我是摄影师。",
            "speaker": "Thomas"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_02_dialogue.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "Comment tu t'appelles ?",
        "en": "What's your name?",
        "zh": "你叫什么名字？",
        "speaker": "",
        "say": "Comment tu t'appelles ?",
        "cardId": "fr-classroom-l02-01"
      },
      {
        "fr": "Et toi ?",
        "en": "And you?",
        "zh": "你呢？",
        "speaker": "",
        "say": "Et toi ?",
        "cardId": "fr-classroom-l02-02"
      },
      {
        "fr": "Enchanté ! / Enchantée !",
        "en": "Nice to meet you!",
        "zh": "很高兴认识你！（男／女）",
        "speaker": "",
        "say": "Enchanté !",
        "cardId": "fr-classroom-l02-03"
      },
      {
        "fr": "Tu viens d'où ?",
        "en": "Where are you from?",
        "zh": "你来自哪里？",
        "speaker": "",
        "say": "Tu viens d'où ?",
        "cardId": "fr-classroom-l02-04"
      },
      {
        "fr": "Je viens de…",
        "en": "I'm from…",
        "zh": "我来自……",
        "speaker": "",
        "say": "Je viens de Chine.",
        "cardId": "fr-classroom-l02-05"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Use the question to ask about someone's origin. Je viens de Chine is a complete reply. Country names may use other prepositions; learn this example as a whole.",
      "zh": "用问句询问对方来自哪里。Je viens de Chine 是完整回答。不同国名的介词可能不同，本课先整体学习这个例句。"
    },
    "grammarTitle": {
      "en": "Asking where someone is from",
      "zh": "询问来源"
    },
    "examples": [
      {
        "fr": "Tu viens d'où ?",
        "en": "Where are you from?",
        "zh": "你来自哪里？",
        "speaker": ""
      },
      {
        "fr": "Je viens de Chine.",
        "en": "I'm from China.",
        "zh": "我来自中国。",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which question asks someone's name?",
          "zh": "哪句询问姓名？"
        },
        "options": [
          {
            "fr": "Tu viens d'où ?"
          },
          {
            "fr": "Comment tu t'appelles ?"
          },
          {
            "fr": "Et toi ?"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Comment tu t'appelles ? asks for a name.",
          "zh": "Comment tu t'appelles ? 询问名字。"
        },
        "pronunciation": "Comment tu t'appelles ?"
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen and choose the meaning.",
          "zh": "听音选义。"
        },
        "options": [
          {
            "en": "Where are you from?",
            "zh": "你来自哪里？"
          },
          {
            "en": "What's your name?",
            "zh": "你叫什么名字？"
          },
          {
            "en": "Nice to meet you!",
            "zh": "很高兴认识你！"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Tu viens d'où ? asks about origin.",
          "zh": "Tu viens d'où ? 询问来源。"
        },
        "listening": "Tu viens d'où ?"
      },
      {
        "id": "q3",
        "question": {
          "en": "How does Anna say where she is from?",
          "zh": "Anna 如何说明来自哪里？"
        },
        "options": [
          {
            "fr": "Je m'appelle Anna."
          },
          {
            "fr": "Enchantée !"
          },
          {
            "fr": "Je viens de Chine."
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Je viens de Chine means I'm from China.",
          "zh": "Je viens de Chine 表示我来自中国。"
        },
        "pronunciation": "Je viens de Chine."
      },
      {
        "id": "q4",
        "question": {
          "en": "What can you say when you first meet someone?",
          "zh": "初次认识别人时可以说什么？"
        },
        "options": [
          {
            "fr": "Enchanté ! / Enchantée !"
          },
          {
            "fr": "Je viens de Chine."
          },
          {
            "fr": "Et toi ?"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Enchanté (male speaker) and Enchantée (female speaker) mean Nice to meet you and sound the same.",
          "zh": "Enchanté（男性说法）和 Enchantée（女性说法）都表示很高兴认识你，发音相同。"
        },
        "pronunciation": "Enchanté !"
      },
      {
        "id": "q5",
        "question": {
          "en": "Which expression returns a question to the other person?",
          "zh": "哪句把问题回问对方？"
        },
        "options": [
          {
            "fr": "Salut !"
          },
          {
            "fr": "Et toi ?"
          },
          {
            "fr": "Merci."
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Et toi ? means And you?",
          "zh": "Et toi ? 表示你呢？"
        },
        "pronunciation": "Et toi ?"
      }
    ],
    "speaking": [
      {
        "en": "Ask a new colleague their name and where they are from. Introduce yourself as Anna and return the question.",
        "zh": "询问新同事姓名及来源。以 Anna 的身份介绍自己，再回问对方。"
      }
    ],
    "demo": [
      "Comment tu t'appelles ?",
      "Je m'appelle Anna. Enchantée !",
      "Tu viens d'où ?",
      "Je viens de Chine. Et toi ?"
    ],
    "phonetics": {
      "en": "In toi, oi is pronounced as one smooth vowel glide. Listen and repeat.",
      "zh": "toi 中的 oi 连贯地读成一个滑音。听后跟读。"
    },
    "sound": "oi /wa/",
    "samples": [
      "toi"
    ],
    "level": "Pre-A1"
  },
  {
    "id": "03",
    "title": "À la boulangerie",
    "topic": {
      "en": "At the bakery",
      "zh": "在面包店"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can order breakfast politely, say how many I want, and finish my order.",
      "zh": "我能礼貌购买早餐、表达数量并确认点单结束。"
    },
    "scene": {
      "en": "Anna orders croissants, a baguette and a coffee at a bakery.",
      "zh": "Anna 在面包店购买可颂、法棍和咖啡。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "À la boulangerie",
        "en": "At the bakery",
        "zh": "在面包店",
        "lines": [
          {
            "fr": "Bonjour !",
            "en": "Hello!",
            "zh": "您好！",
            "speaker": "Vendeur"
          },
          {
            "fr": "Bonjour ! Je voudrais deux croissants et une baguette, s'il vous plaît.",
            "en": "Hello! I'd like two croissants and a baguette, please.",
            "zh": "您好！我想要两个可颂和一根法棍，谢谢。",
            "speaker": "Anna"
          },
          {
            "fr": "Deux croissants et une baguette ?",
            "en": "Two croissants and a baguette?",
            "zh": "两个可颂和一根法棍？",
            "speaker": "Vendeur"
          },
          {
            "fr": "Oui, c'est ça.",
            "en": "Yes, that's right.",
            "zh": "对，就是这样。",
            "speaker": "Anna"
          },
          {
            "fr": "Autre chose ?",
            "en": "Anything else?",
            "zh": "还要别的吗？",
            "speaker": "Vendeur"
          },
          {
            "fr": "Un café aussi, s'il vous plaît.",
            "en": "A coffee too, please.",
            "zh": "再来一杯咖啡，谢谢。",
            "speaker": "Anna"
          },
          {
            "fr": "Ce sera tout ?",
            "en": "Will that be all?",
            "zh": "就这些吗？",
            "speaker": "Vendeur"
          },
          {
            "fr": "Oui, c'est tout.",
            "en": "Yes, that's all.",
            "zh": "对，就这些。",
            "speaker": "Anna"
          },
          {
            "fr": "Voilà !",
            "en": "Here you go!",
            "zh": "给您！",
            "speaker": "Vendeur"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_03_dialogue.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "Je voudrais…",
        "en": "I'd like…",
        "zh": "我想要……",
        "speaker": "",
        "say": "Je voudrais deux croissants.",
        "cardId": "fr-classroom-l03-01"
      },
      {
        "fr": "un croissant",
        "en": "a croissant",
        "zh": "一个可颂",
        "speaker": "",
        "say": "un croissant",
        "cardId": "fr-classroom-l03-02"
      },
      {
        "fr": "une baguette",
        "en": "a baguette",
        "zh": "一根法棍",
        "speaker": "",
        "say": "une baguette",
        "cardId": "fr-classroom-l03-03"
      },
      {
        "fr": "deux",
        "en": "two",
        "zh": "二",
        "speaker": "",
        "say": "deux",
        "cardId": "fr-classroom-l03-04"
      },
      {
        "fr": "S'il vous plaît.",
        "en": "Please (polite)",
        "zh": "请（礼貌用语）",
        "speaker": "",
        "say": "S'il vous plaît.",
        "cardId": "fr-classroom-l03-05"
      },
      {
        "fr": "C'est tout.",
        "en": "That's all.",
        "zh": "就这些。",
        "speaker": "",
        "say": "C'est tout.",
        "cardId": "fr-classroom-l03-06"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Learn un and une with the noun. After deux, croissant takes a plural -s in writing; this final s is silent here.",
      "zh": "把 un、une 与名词一起记。deux 后 croissant 写作复数，词尾 s 在这里不发音。"
    },
    "grammarTitle": {
      "en": "One or two",
      "zh": "一个还是两个"
    },
    "examples": [
      {
        "fr": "un croissant",
        "en": "one croissant",
        "zh": "一个可颂",
        "speaker": ""
      },
      {
        "fr": "deux croissants",
        "en": "two croissants",
        "zh": "两个可颂",
        "speaker": ""
      },
      {
        "fr": "une baguette",
        "en": "one baguette",
        "zh": "一根法棍",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which expression starts a polite order?",
          "zh": "哪句可开启礼貌点单？"
        },
        "options": [
          {
            "fr": "C'est tout."
          },
          {
            "fr": "Je voudrais…"
          },
          {
            "fr": "Et toi ?"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Je voudrais means I'd like.",
          "zh": "Je voudrais 表示我想要。"
        },
        "pronunciation": "Je voudrais deux croissants."
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen: how many croissants?",
          "zh": "听音：几个可颂？"
        },
        "options": [
          {
            "en": "One",
            "zh": "一个"
          },
          {
            "en": "Two",
            "zh": "两个"
          },
          {
            "en": "A baguette",
            "zh": "一根法棍"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Deux croissants means two croissants.",
          "zh": "Deux croissants 表示两个可颂。"
        },
        "listening": "Deux croissants."
      },
      {
        "id": "q3",
        "question": {
          "en": "Which is a baguette?",
          "zh": "哪项表示一根法棍？"
        },
        "options": [
          {
            "fr": "un croissant"
          },
          {
            "fr": "deux croissants"
          },
          {
            "fr": "une baguette"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Une baguette is a baguette.",
          "zh": "Une baguette 是一根法棍。"
        },
        "pronunciation": "une baguette"
      },
      {
        "id": "q4",
        "question": {
          "en": "How do you say please to the shop assistant?",
          "zh": "对店员说“请”用哪句？"
        },
        "options": [
          {
            "fr": "S'il vous plaît."
          },
          {
            "fr": "Enchantée !"
          },
          {
            "fr": "Ça va ?"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "S'il vous plaît is the polite form of please.",
          "zh": "S'il vous plaît 是礼貌的请求表达。"
        },
        "pronunciation": "S'il vous plaît."
      },
      {
        "id": "q5",
        "question": {
          "en": "You have finished ordering. What do you say?",
          "zh": "已经点完了，怎么说？"
        },
        "options": [
          {
            "fr": "Je voudrais…"
          },
          {
            "fr": "C'est tout."
          },
          {
            "fr": "Bonjour !"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "C'est tout means that's all.",
          "zh": "C'est tout 表示就这些。"
        },
        "pronunciation": "C'est tout."
      }
    ],
    "speaking": [
      {
        "en": "Order two croissants and a baguette politely. Then say that is all.",
        "zh": "礼貌点两个可颂和一根法棍，然后表示点完了。"
      }
    ],
    "demo": [
      "Bonjour !",
      "Je voudrais deux croissants et une baguette, s'il vous plaît.",
      "C'est tout."
    ],
    "phonetics": {
      "en": "The an in croissant is a nasal vowel. Do not add a separate n or ng sound.",
      "zh": "croissant 中的 an 是鼻化元音，不要在后面另加 n 或 ng 音。"
    },
    "sound": "an /ɑ̃/",
    "samples": [
      "croissant"
    ],
    "level": "Pre-A1"
  },
  {
    "id": "04",
    "title": "Voici Moka !",
    "topic": {
      "en": "At home",
      "zh": "在家"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can introduce a pet and describe its name, age and personality.",
      "zh": "我能介绍宠物的名字、年龄和性格。"
    },
    "scene": {
      "en": "Camille introduces her three-year-old cat Moka to Anna.",
      "zh": "Camille 向 Anna 介绍三岁的猫咪 Moka。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "À la maison",
        "en": "At home",
        "zh": "在家",
        "lines": [
          {
            "fr": "Voici Moka, mon chat.",
            "en": "Here's Moka, my cat.",
            "zh": "这是 Moka，我的猫。",
            "speaker": "Camille"
          },
          {
            "fr": "Oh, il est mignon ! Moka, c'est son nom ?",
            "en": "Oh, he's cute! Moka, is that his name?",
            "zh": "哦，它好可爱！Moka 是它的名字吗？",
            "speaker": "Anna"
          },
          {
            "fr": "Oui, il s'appelle Moka.",
            "en": "Yes, his name is Moka.",
            "zh": "对，它叫 Moka。",
            "speaker": "Camille"
          },
          {
            "fr": "Il a quel âge ?",
            "en": "How old is he?",
            "zh": "它几岁了？",
            "speaker": "Anna"
          },
          {
            "fr": "Il a trois ans.",
            "en": "He's three years old.",
            "zh": "它三岁了。",
            "speaker": "Camille"
          },
          {
            "fr": "Il est gentil ?",
            "en": "Is he friendly?",
            "zh": "它温顺吗？",
            "speaker": "Anna"
          },
          {
            "fr": "Oui, il est très gentil.",
            "en": "Yes, he's very friendly.",
            "zh": "是的，它很温顺。",
            "speaker": "Camille"
          },
          {
            "fr": "Viens, Moka !",
            "en": "Come here, Moka!",
            "zh": "过来，Moka！",
            "speaker": "Anna"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_04_dialogue.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "Voici…",
        "en": "Here's…",
        "zh": "这是……",
        "speaker": "",
        "say": "Voici Moka.",
        "cardId": "fr-classroom-l04-01"
      },
      {
        "fr": "un chat",
        "en": "a cat",
        "zh": "一只猫",
        "speaker": "",
        "say": "un chat",
        "cardId": "fr-classroom-l04-02"
      },
      {
        "fr": "Il s'appelle…",
        "en": "His name is…",
        "zh": "它叫……",
        "speaker": "",
        "say": "Il s'appelle Moka.",
        "cardId": "fr-classroom-l04-03"
      },
      {
        "fr": "Il a… ans.",
        "en": "He is… years old.",
        "zh": "它……岁。",
        "speaker": "",
        "say": "Il a trois ans.",
        "cardId": "fr-classroom-l04-04"
      },
      {
        "fr": "mignon",
        "en": "cute",
        "zh": "可爱的",
        "speaker": "",
        "say": "mignon",
        "cardId": "fr-classroom-l04-05"
      },
      {
        "fr": "gentil",
        "en": "gentle; friendly",
        "zh": "温顺的；友善的",
        "speaker": "",
        "say": "gentil",
        "cardId": "fr-classroom-l04-06"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "French uses avoir to express age. Learn Il a trois ans as a whole; trois means three.",
      "zh": "法语用 avoir 表达年龄。把 Il a trois ans 作为整体学习；trois 是三。"
    },
    "grammarTitle": {
      "en": "Age",
      "zh": "年龄"
    },
    "examples": [
      {
        "fr": "Il a quel âge ?",
        "en": "How old is he?",
        "zh": "它几岁了？",
        "speaker": ""
      },
      {
        "fr": "Il a trois ans.",
        "en": "He's three years old.",
        "zh": "它三岁了。",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which phrase introduces Moka?",
          "zh": "哪句介绍 Moka？"
        },
        "options": [
          {
            "fr": "Voici Moka."
          },
          {
            "fr": "Il a trois ans."
          },
          {
            "fr": "Et toi ?"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Voici introduces someone or something.",
          "zh": "Voici 用于介绍人或事物。"
        },
        "pronunciation": "Voici Moka."
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen and choose the meaning.",
          "zh": "听音选义。"
        },
        "options": [
          {
            "en": "He's cute.",
            "zh": "它很可爱。"
          },
          {
            "en": "His name is Moka.",
            "zh": "它叫 Moka。"
          },
          {
            "en": "He's friendly.",
            "zh": "它很温顺。"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Il s'appelle introduces his name.",
          "zh": "Il s'appelle 介绍它的名字。"
        },
        "listening": "Il s'appelle Moka."
      },
      {
        "id": "q3",
        "question": {
          "en": "What is a cat in French?",
          "zh": "猫用法语怎么说？"
        },
        "options": [
          {
            "fr": "une baguette"
          },
          {
            "fr": "un croissant"
          },
          {
            "fr": "un chat"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Un chat means a cat.",
          "zh": "Un chat 表示一只猫。"
        },
        "pronunciation": "un chat"
      },
      {
        "id": "q4",
        "question": {
          "en": "How old is Moka?",
          "zh": "Moka 几岁了？"
        },
        "options": [
          {
            "fr": "Il a trois ans."
          },
          {
            "fr": "Il est mignon."
          },
          {
            "fr": "Il est gentil."
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Il a trois ans means he's three.",
          "zh": "Il a trois ans 表示它三岁。"
        },
        "pronunciation": "Il a trois ans."
      },
      {
        "id": "q5",
        "question": {
          "en": "Which pair means cute and friendly?",
          "zh": "哪组词表示可爱和温顺？"
        },
        "options": [
          {
            "fr": "Bonjour / Merci"
          },
          {
            "fr": "mignon / gentil"
          },
          {
            "fr": "deux / trois"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Mignon means cute; gentil means friendly or gentle.",
          "zh": "mignon 表示可爱，gentil 表示温顺、友善。"
        },
        "pronunciation": "mignon, gentil"
      }
    ],
    "speaking": [
      {
        "en": "Introduce Moka: say his name, age and personality.",
        "zh": "介绍 Moka：说出它的名字、年龄和性格。"
      }
    ],
    "demo": [
      "Voici Moka, mon chat.",
      "Il s'appelle Moka.",
      "Il a trois ans.",
      "Il est mignon et gentil."
    ],
    "phonetics": {
      "en": "The ch in chat sounds like the sh in English shop. Listen and repeat.",
      "zh": "chat 的 ch 类似英语 shop 中的 sh 音，听后跟读。"
    },
    "sound": "ch /ʃ/",
    "samples": [
      "chat"
    ],
    "level": "Pre-A1 → A1"
  },
  {
    "id": "05",
    "title": "On se retrouve à quelle heure ?",
    "topic": {
      "en": "Just after midday",
      "zh": "午后"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can ask the time and arrange a meeting time.",
      "zh": "我能询问当前时间，并约定见面时间。"
    },
    "scene": {
      "en": "At work, Anna and Thomas talk about lunch and arrange to meet again in the evening.",
      "zh": "Anna 和 Thomas 在工作室商量午餐，并约定晚上再见面。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "À midi passé",
        "en": "Just after midday",
        "zh": "午后",
        "lines": [
          {
            "fr": "Quelle heure est-il ?",
            "en": "What time is it?",
            "zh": "几点了？",
            "speaker": "Anna"
          },
          {
            "fr": "Il est une heure. On mange ?",
            "en": "It's one o'clock. Shall we eat?",
            "zh": "一点了。我们吃饭吧？",
            "speaker": "Thomas"
          },
          {
            "fr": "Oui. Et après, on prend un café ?",
            "en": "Yes. And afterwards, shall we have a coffee?",
            "zh": "好啊。之后喝杯咖啡吧？",
            "speaker": "Anna"
          },
          {
            "fr": "Bonne idée !",
            "en": "Good idea!",
            "zh": "好主意！",
            "speaker": "Thomas"
          }
        ],
        "audio": "assets/fr-mp3/fr05_scene1.mp3",
        "type": "dialogue"
      },
      {
        "id": "scene2",
        "title": "Rendez-vous ce soir",
        "en": "Meeting this evening",
        "zh": "约定晚上见面",
        "lines": [
          {
            "fr": "Et ce soir, on se retrouve à quelle heure ?",
            "en": "And this evening, what time shall we meet?",
            "zh": "那今晚我们几点见面？",
            "speaker": "Thomas"
          },
          {
            "fr": "À six heures, devant le studio ?",
            "en": "At six, in front of the studio?",
            "zh": "六点，在工作室门口？",
            "speaker": "Anna"
          },
          {
            "fr": "Parfait ! À ce soir !",
            "en": "Perfect! See you this evening!",
            "zh": "太好了！今晚见！",
            "speaker": "Thomas"
          }
        ],
        "audio": "assets/fr-mp3/fr05_scene2.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "Quelle heure est-il ?",
        "en": "What time is it?",
        "zh": "几点了？",
        "speaker": "",
        "say": "Quelle heure est-il ?",
        "cardId": "fr-classroom-l05-01"
      },
      {
        "fr": "Il est… heure(s).",
        "en": "It's… o'clock.",
        "zh": "现在……点。",
        "speaker": "",
        "say": "Il est une heure.",
        "cardId": "fr-classroom-l05-02"
      },
      {
        "fr": "À… heure(s).",
        "en": "At… o'clock.",
        "zh": "在……点。",
        "speaker": "",
        "say": "À six heures.",
        "cardId": "fr-classroom-l05-03"
      },
      {
        "fr": "On se retrouve à quelle heure ?",
        "en": "What time shall we meet?",
        "zh": "我们几点见面？",
        "speaker": "",
        "say": "On se retrouve à quelle heure ?",
        "cardId": "fr-classroom-l05-04"
      },
      {
        "fr": "Bonne idée !",
        "en": "Good idea!",
        "zh": "好主意！",
        "speaker": "",
        "say": "Bonne idée !",
        "cardId": "fr-classroom-l05-05"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Use Il est to tell the current time and à to say when something happens. Une heure is singular; six heures is plural. Une means one here, six means six.",
      "zh": "Il est 用来报当前时间，à 表示事情发生的时间。une heure 是单数，six heures 是复数。这里 une 是一，six 是六。"
    },
    "grammarTitle": {
      "en": "Time now or meeting time?",
      "zh": "当前时间还是约定时间？"
    },
    "examples": [
      {
        "fr": "Il est une heure.",
        "en": "It's one o'clock.",
        "zh": "现在一点。",
        "speaker": ""
      },
      {
        "fr": "Il est six heures.",
        "en": "It's six o'clock.",
        "zh": "现在六点。",
        "speaker": ""
      },
      {
        "fr": "À six heures.",
        "en": "At six o'clock.",
        "zh": "六点钟（见面时间）。",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which sentence asks the current time?",
          "zh": "哪句询问当前时间？"
        },
        "options": [
          {
            "fr": "On se retrouve à quelle heure ?"
          },
          {
            "fr": "Quelle heure est-il ?"
          },
          {
            "fr": "Bonne idée !"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Quelle heure est-il ? asks what time it is now.",
          "zh": "Quelle heure est-il ? 询问现在几点。"
        },
        "pronunciation": "Quelle heure est-il ?"
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen: what time is it?",
          "zh": "听音：现在几点？"
        },
        "options": [
          {
            "en": "One o'clock",
            "zh": "一点"
          },
          {
            "en": "Six o'clock",
            "zh": "六点"
          },
          {
            "en": "Two o'clock",
            "zh": "两点"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Il est une heure means it's one o'clock.",
          "zh": "Il est une heure 表示现在一点。"
        },
        "listening": "Il est une heure."
      },
      {
        "id": "q3",
        "question": {
          "en": "Which sentence asks when to meet?",
          "zh": "哪句询问见面时间？"
        },
        "options": [
          {
            "fr": "Il est six heures."
          },
          {
            "fr": "À six heures."
          },
          {
            "fr": "On se retrouve à quelle heure ?"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "On se retrouve à quelle heure ? asks when to meet.",
          "zh": "On se retrouve à quelle heure ? 用来约定见面时间。"
        },
        "pronunciation": "On se retrouve à quelle heure ?"
      },
      {
        "id": "q4",
        "question": {
          "en": "Your friend asks when to meet. How do you answer 'At six'?",
          "zh": "朋友问几点见面。怎样回答“六点”？"
        },
        "options": [
          {
            "fr": "À six heures."
          },
          {
            "fr": "Il est une heure."
          },
          {
            "fr": "Quelle heure est-il ?"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "À six heures gives the meeting time.",
          "zh": "À six heures 表示约定在六点。"
        },
        "pronunciation": "À six heures."
      },
      {
        "id": "q5",
        "question": {
          "en": "How do you say 'Good idea!'?",
          "zh": "怎样说“好主意”？"
        },
        "options": [
          {
            "fr": "Merci."
          },
          {
            "fr": "Bonne idée !"
          },
          {
            "fr": "Et toi ?"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Bonne idée expresses agreement with a suggestion.",
          "zh": "Bonne idée 表示赞同提议。"
        },
        "pronunciation": "Bonne idée !"
      }
    ],
    "speaking": [
      {
        "en": "Ask the current time, then ask a friend when to meet. Agree to meet at six.",
        "zh": "先询问当前时间，再询问朋友几点见面，约定六点见面。"
      }
    ],
    "demo": [
      "Quelle heure est-il ?",
      "Il est une heure.",
      "On se retrouve à quelle heure ?",
      "À six heures.",
      "Bonne idée !"
    ],
    "phonetics": {
      "en": "In six heures, connect the final consonant of six to heures with a /z/ sound. Listen to the two words together.",
      "zh": "six heures 中 six 的词尾与 heures 连起来读成 /z/ 音。把两个词连在一起听和跟读。"
    },
    "sound": "Liaison /z/ · 联诵",
    "samples": [
      "six heures"
    ],
    "level": "Pre-A1 → A1"
  },
  {
    "id": "06",
    "title": "Il pleut !",
    "topic": {
      "en": "Before the walk",
      "zh": "散步前"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can describe the weather, suggest where to go and make a simple request to a friend.",
      "zh": "我能描述天气、提议去哪里，并向朋友提出简单请求。"
    },
    "scene": {
      "en": "Anna and Thomas plan a walk. When it starts raining, they go to a café and decide to have ice cream.",
      "zh": "Anna 和 Thomas 原本打算散步。下雨后，他们改去咖啡馆，并决定吃冰淇淋。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "Avant la promenade",
        "en": "Before the walk",
        "zh": "散步前",
        "lines": [
          {
            "fr": "Il fait beau aujourd'hui ! On va au parc ?",
            "en": "The weather is nice today! Shall we go to the park?",
            "zh": "今天天气真好！去公园吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Bonne idée, mais il fait froid.",
            "en": "Good idea, but it's cold.",
            "zh": "好主意，但是天气有点冷。",
            "speaker": "Anna"
          },
          {
            "fr": "Tu as une veste ?",
            "en": "Do you have a jacket?",
            "zh": "你有外套吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Oui, j'ai une veste.",
            "en": "Yes, I have a jacket.",
            "zh": "有，我有外套。",
            "speaker": "Anna"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_06a.mp3",
        "type": "dialogue"
      },
      {
        "id": "scene2",
        "title": "Sous la pluie",
        "en": "In the rain",
        "zh": "下雨时",
        "lines": [
          {
            "fr": "Oh, il pleut !",
            "en": "Oh, it's raining!",
            "zh": "哦，下雨了！",
            "speaker": "Anna"
          },
          {
            "fr": "On rentre au studio ?",
            "en": "Shall we go back to the studio?",
            "zh": "我们回工作室吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Non, on va au café !",
            "en": "No, let's go to the café!",
            "zh": "不，我们去咖啡馆吧！",
            "speaker": "Anna"
          },
          {
            "fr": "D'accord !",
            "en": "Okay!",
            "zh": "好！",
            "speaker": "Thomas"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_06b_raw.mp3",
        "type": "dialogue"
      },
      {
        "id": "scene3",
        "title": "Au café",
        "en": "At the café",
        "zh": "在咖啡馆",
        "lines": [
          {
            "fr": "Il fait chaud ici !",
            "en": "It's warm in here!",
            "zh": "这里好暖和！",
            "speaker": "Anna"
          },
          {
            "fr": "On prend une glace ?",
            "en": "Shall we have some ice cream?",
            "zh": "我们吃个冰淇淋吧？",
            "speaker": "Thomas"
          },
          {
            "fr": "Oui, une glace au chocolat, s'il te plaît !",
            "en": "Yes, chocolate ice cream, please!",
            "zh": "好啊，我要巧克力味的冰淇淋，谢谢！",
            "speaker": "Anna"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_06c_raw.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "Il pleut.",
        "en": "It's raining.",
        "zh": "下雨了。",
        "speaker": "",
        "say": "Il pleut.",
        "cardId": "fr-classroom-l06-01"
      },
      {
        "fr": "Il fait beau.",
        "en": "The weather is nice.",
        "zh": "天气很好。",
        "speaker": "",
        "say": "Il fait beau.",
        "cardId": "fr-classroom-l06-02"
      },
      {
        "fr": "Il fait froid.",
        "en": "It's cold.",
        "zh": "天气冷。",
        "speaker": "",
        "say": "Il fait froid.",
        "cardId": "fr-classroom-l06-03"
      },
      {
        "fr": "Il fait chaud.",
        "en": "It's hot or warm.",
        "zh": "天气热；很暖和。",
        "speaker": "",
        "say": "Il fait chaud.",
        "cardId": "fr-classroom-l06-04"
      },
      {
        "fr": "On va… ?",
        "en": "Shall we go…?",
        "zh": "我们去……吗？",
        "speaker": "",
        "say": "On va au parc ?",
        "cardId": "fr-classroom-l06-05"
      },
      {
        "fr": "S'il te plaît.",
        "en": "Please (informal)",
        "zh": "请（熟人之间）",
        "speaker": "",
        "say": "S'il te plaît.",
        "cardId": "fr-classroom-l06-06"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Learn Il fait beau, Il fait froid and Il fait chaud as patterns. Il pleut is a different fixed expression; do not add fait.",
      "zh": "把 Il fait beau、Il fait froid、Il fait chaud 作为固定表达学习。Il pleut 是另一个固定表达，不能再加 fait。"
    },
    "grammarTitle": {
      "en": "Talking about the weather",
      "zh": "描述天气"
    },
    "examples": [
      {
        "fr": "Il fait beau.",
        "en": "The weather is nice.",
        "zh": "天气很好。",
        "speaker": ""
      },
      {
        "fr": "Il fait froid.",
        "en": "It's cold.",
        "zh": "天气冷。",
        "speaker": ""
      },
      {
        "fr": "Il fait chaud.",
        "en": "It's warm/hot.",
        "zh": "天气暖和/热。",
        "speaker": ""
      },
      {
        "fr": "Il pleut.",
        "en": "It's raining.",
        "zh": "下雨了。",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which expression means the weather is nice?",
          "zh": "哪句表示天气很好？"
        },
        "options": [
          {
            "fr": "Il fait froid."
          },
          {
            "fr": "Il fait beau."
          },
          {
            "fr": "Il pleut."
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Il fait beau describes nice weather.",
          "zh": "Il fait beau 表示天气很好。"
        },
        "pronunciation": "Il fait beau."
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen and choose the meaning.",
          "zh": "听音选义。"
        },
        "options": [
          {
            "en": "It's raining.",
            "zh": "下雨了。"
          },
          {
            "en": "It's warm.",
            "zh": "很暖和。"
          },
          {
            "en": "It's cold.",
            "zh": "天气冷。"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Il pleut means it's raining.",
          "zh": "Il pleut 表示下雨了。"
        },
        "listening": "Il pleut."
      },
      {
        "id": "q3",
        "question": {
          "en": "Which sentence means 'It's cold'?",
          "zh": "哪句表示天气冷？"
        },
        "options": [
          {
            "fr": "Il fait chaud."
          },
          {
            "fr": "Il fait froid."
          },
          {
            "fr": "Il fait beau."
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Il fait froid means it's cold.",
          "zh": "Il fait froid 表示天气冷。"
        },
        "pronunciation": "Il fait froid."
      },
      {
        "id": "q4",
        "question": {
          "en": "Listen: what does Anna say about the café?",
          "zh": "听音：Anna 怎么描述咖啡馆？"
        },
        "options": [
          {
            "en": "It's warm here.",
            "zh": "这里很暖和。"
          },
          {
            "en": "It's raining.",
            "zh": "下雨了。"
          },
          {
            "en": "It's cold here.",
            "zh": "这里很冷。"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Il fait chaud ici means it is warm or hot here.",
          "zh": "Il fait chaud ici 表示这里很暖和或很热。"
        },
        "listening": "Il fait chaud ici !"
      },
      {
        "id": "q5",
        "question": {
          "en": "How do you suggest going to the park?",
          "zh": "如何提议去公园？"
        },
        "options": [
          {
            "fr": "Il pleut."
          },
          {
            "fr": "Bonne idée !"
          },
          {
            "fr": "On va au parc ?"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "On va… ? is a simple suggestion to go somewhere.",
          "zh": "On va… ? 用来提议去某处。"
        },
        "pronunciation": "On va au parc ?"
      },
      {
        "id": "q6",
        "question": {
          "en": "Which form of 'please' is appropriate with a close friend?",
          "zh": "与熟人说“请”适合用哪个表达？"
        },
        "options": [
          {
            "fr": "S'il te plaît."
          },
          {
            "fr": "Enchantée !"
          },
          {
            "fr": "C'est tout."
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "S'il te plaît uses the informal te.",
          "zh": "S'il te plaît 使用熟人之间的 te。"
        },
        "pronunciation": "S'il te plaît."
      }
    ],
    "speaking": [
      {
        "en": "Describe the weather, suggest going to the park, then change plans when it rains.",
        "zh": "描述天气，提议去公园，下雨后再改变计划。"
      }
    ],
    "demo": [
      "Il fait beau ! On va au parc ?",
      "Il pleut !",
      "On va au café !"
    ],
    "phonetics": {
      "en": "In beau and chaud, eau and au both represent the same rounded vowel. Keep your lips rounded as you say it.",
      "zh": "beau 中的 eau 和 chaud 中的 au 都表示同一个圆唇元音。发音时保持嘴唇收圆。"
    },
    "sound": "eau / au → /o/",
    "samples": [
      "beau",
      "chaud"
    ],
    "level": "Pre-A1 → A1"
  },
  {
    "id": "07",
    "title": "J'aime la musique.",
    "topic": {
      "en": "Leisure activities",
      "zh": "兴趣爱好"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can express what I like or do not really like and respond to a simple invitation.",
      "zh": "我能表达喜欢、不太喜欢的事物，并回应简单邀请。"
    },
    "scene": {
      "en": "Anna and Thomas talk about music, cinema and dancing, then arrange to go dancing on Saturday.",
      "zh": "Anna 和 Thomas 聊音乐、电影和舞蹈，并约定周六去跳舞。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "Les loisirs",
        "en": "Leisure activities",
        "zh": "兴趣爱好",
        "lines": [
          {
            "fr": "Tu aimes la musique ?",
            "en": "Do you like music?",
            "zh": "你喜欢音乐吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Oui, j'aime beaucoup la musique. Et toi ?",
            "en": "Yes, I really like music. And you?",
            "zh": "是的，我很喜欢音乐。你呢？",
            "speaker": "Anna"
          },
          {
            "fr": "Moi aussi. J'aime le cinéma.",
            "en": "Me too. I like cinema.",
            "zh": "我也是。我喜欢电影。",
            "speaker": "Thomas"
          },
          {
            "fr": "Moi, je n'aime pas trop le cinéma.",
            "en": "I don't really like cinema.",
            "zh": "我不太喜欢电影。",
            "speaker": "Anna"
          },
          {
            "fr": "Et la danse ?",
            "en": "What about dancing?",
            "zh": "那舞蹈呢？",
            "speaker": "Thomas"
          },
          {
            "fr": "J'adore la danse !",
            "en": "I love dancing!",
            "zh": "我特别喜欢跳舞！",
            "speaker": "Anna"
          },
          {
            "fr": "On va danser samedi ?",
            "en": "Shall we go dancing on Saturday?",
            "zh": "周六一起去跳舞吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Bien sûr ! À quelle heure ?",
            "en": "Of course! At what time?",
            "zh": "当然！几点？",
            "speaker": "Anna"
          },
          {
            "fr": "À six heures et demie ?",
            "en": "At half past six?",
            "zh": "六点半？",
            "speaker": "Thomas"
          },
          {
            "fr": "D'accord !",
            "en": "Okay!",
            "zh": "好啊！",
            "speaker": "Anna"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_07_dialogue.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "J'aime…",
        "en": "I like…",
        "zh": "我喜欢……",
        "speaker": "",
        "say": "J'aime le cinéma.",
        "cardId": "fr-classroom-l07-01"
      },
      {
        "fr": "Je n'aime pas trop…",
        "en": "I don't really like…",
        "zh": "我不太喜欢……",
        "speaker": "",
        "say": "Je n'aime pas trop le cinéma.",
        "cardId": "fr-classroom-l07-02"
      },
      {
        "fr": "J'adore…",
        "en": "I love…",
        "zh": "我特别喜欢……",
        "speaker": "",
        "say": "J'adore la danse !",
        "cardId": "fr-classroom-l07-03"
      },
      {
        "fr": "la musique",
        "en": "music",
        "zh": "音乐",
        "speaker": "",
        "say": "la musique",
        "cardId": "fr-classroom-l07-04"
      },
      {
        "fr": "le cinéma",
        "en": "cinema; movies",
        "zh": "电影",
        "speaker": "",
        "say": "le cinéma",
        "cardId": "fr-classroom-l07-05"
      },
      {
        "fr": "la danse",
        "en": "dance; dancing",
        "zh": "舞蹈；跳舞",
        "speaker": "",
        "say": "la danse",
        "cardId": "fr-classroom-l07-06"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Use these three fixed patterns with the nouns shown here. Pas trop softens the negative. J'aime beaucoup is a stronger way to say you like something.",
      "zh": "用这三个固定句框搭配本课名词。pas trop 让否定语气较委婉；J'aime beaucoup 表示非常喜欢。"
    },
    "grammarTitle": {
      "en": "Degrees of liking",
      "zh": "喜好程度"
    },
    "examples": [
      {
        "fr": "J'aime la musique.",
        "en": "I like music.",
        "zh": "我喜欢音乐。",
        "speaker": ""
      },
      {
        "fr": "Je n'aime pas trop le cinéma.",
        "en": "I don't really like cinema.",
        "zh": "我不太喜欢电影。",
        "speaker": ""
      },
      {
        "fr": "J'adore la danse !",
        "en": "I love dancing!",
        "zh": "我特别喜欢跳舞！",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which means 'I like music'?",
          "zh": "哪句表示我喜欢音乐？"
        },
        "options": [
          {
            "fr": "J'aime la musique."
          },
          {
            "fr": "J'adore la danse !"
          },
          {
            "fr": "Je n'aime pas trop le cinéma."
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "J'aime expresses liking.",
          "zh": "J'aime 表示喜欢。"
        },
        "pronunciation": "J'aime la musique."
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen and choose the meaning.",
          "zh": "听音选义。"
        },
        "options": [
          {
            "en": "I love cinema.",
            "zh": "我特别喜欢电影。"
          },
          {
            "en": "I don't really like cinema.",
            "zh": "我不太喜欢电影。"
          },
          {
            "en": "I like music.",
            "zh": "我喜欢音乐。"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Je n'aime pas trop means I don't really like.",
          "zh": "Je n'aime pas trop 表示不太喜欢。"
        },
        "listening": "Je n'aime pas trop le cinéma."
      },
      {
        "id": "q3",
        "question": {
          "en": "Which sentence means 'I love dancing'?",
          "zh": "哪句表示我特别喜欢跳舞？"
        },
        "options": [
          {
            "fr": "J'aime la musique."
          },
          {
            "fr": "Je n'aime pas trop le cinéma."
          },
          {
            "fr": "J'adore la danse !"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "J'adore expresses strong liking.",
          "zh": "J'adore 表示非常喜欢。"
        },
        "pronunciation": "J'adore la danse !"
      },
      {
        "id": "q4",
        "question": {
          "en": "Which noun means cinema?",
          "zh": "哪个名词表示电影？"
        },
        "options": [
          {
            "fr": "le cinéma"
          },
          {
            "fr": "la danse"
          },
          {
            "fr": "la musique"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Le cinéma means cinema or movies.",
          "zh": "le cinéma 表示电影。"
        },
        "pronunciation": "le cinéma"
      },
      {
        "id": "q5",
        "question": {
          "en": "Which noun means dance?",
          "zh": "哪个名词表示舞蹈？"
        },
        "options": [
          {
            "fr": "la musique"
          },
          {
            "fr": "la danse"
          },
          {
            "fr": "le cinéma"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "La danse means dance.",
          "zh": "la danse 表示舞蹈。"
        },
        "pronunciation": "la danse"
      },
      {
        "id": "q6",
        "question": {
          "en": "A friend asks when to meet. Which expression asks 'At what time?'?",
          "zh": "想问见面时间，哪句表示“几点”？"
        },
        "options": [
          {
            "fr": "Et toi ?"
          },
          {
            "fr": "J'adore la danse !"
          },
          {
            "fr": "À quelle heure ?"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "À quelle heure ? asks for the time of an event; it reuses Lesson 05.",
          "zh": "À quelle heure ? 询问事情发生的时间，复用第五课。"
        },
        "pronunciation": "À quelle heure ?"
      }
    ],
    "speaking": [
      {
        "en": "Say one thing you like, one you do not really like, and one you love. Practise asking when to meet.",
        "zh": "说出一种你喜欢、不太喜欢和特别喜欢的事物，再练习询问见面时间。"
      }
    ],
    "demo": [
      "J'aime la musique.",
      "Je n'aime pas trop le cinéma.",
      "J'adore la danse !",
      "À quelle heure ?"
    ],
    "phonetics": {
      "en": "Listen to the an in danse and danser. Both begin with the same nasal vowel after d, without a separate n sound.",
      "zh": "听 danse 和 danser 中的 an，两个词在 d 后都有同一个鼻化元音，不要另加 n 音。"
    },
    "sound": "an /ɑ̃/ · 复习鼻化元音",
    "samples": [
      "danse",
      "danser"
    ],
    "level": "A1 入门"
  },
  {
    "id": "08",
    "title": "J'ai mal à la tête.",
    "topic": {
      "en": "At the studio",
      "zh": "在工作室"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can describe simple symptoms, say when I don't know, and understand advice to see a doctor.",
      "zh": "我能描述简单身体不适，表示不知道，并理解去看医生的建议。"
    },
    "scene": {
      "en": "Anna is feeling unwell at work. Thomas asks about her symptoms and suggests that she see a doctor.",
      "zh": "Anna 在工作时身体不舒服。Thomas 询问她的症状，并建议她去看医生。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "Au studio",
        "en": "At the studio",
        "zh": "在工作室",
        "lines": [
          {
            "fr": "Salut, Anna ! Ça va ?",
            "en": "Hi, Anna! How are you?",
            "zh": "嗨，Anna！你还好吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Non, ça ne va pas. J'ai mal à la tête.",
            "en": "No, I'm not feeling well. I have a headache.",
            "zh": "不，我不太舒服。我头疼。",
            "speaker": "Anna"
          },
          {
            "fr": "Tu es fatiguée ?",
            "en": "Are you tired?",
            "zh": "你累吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Oui, je suis très fatiguée. Et j'ai mal à la gorge.",
            "en": "Yes, I'm very tired. And I have a sore throat.",
            "zh": "是的，我很累。还有喉咙疼。",
            "speaker": "Anna"
          },
          {
            "fr": "Tu as de la fièvre ?",
            "en": "Do you have a fever?",
            "zh": "你发烧了吗？",
            "speaker": "Thomas"
          },
          {
            "fr": "Je ne sais pas.",
            "en": "I don't know.",
            "zh": "我不知道。",
            "speaker": "Anna"
          },
          {
            "fr": "Va chez le médecin !",
            "en": "Go see a doctor!",
            "zh": "去看医生吧！",
            "speaker": "Thomas"
          },
          {
            "fr": "D'accord, merci !",
            "en": "Okay, thanks!",
            "zh": "好的，谢谢！",
            "speaker": "Anna"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_08_dialogue.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "Ça ne va pas.",
        "en": "I'm not feeling well.",
        "zh": "我不太舒服。",
        "speaker": "",
        "say": "Ça ne va pas.",
        "cardId": "fr-classroom-l08-01"
      },
      {
        "fr": "fatigué(e)",
        "en": "tired",
        "zh": "疲倦的；累的",
        "speaker": "",
        "say": "fatiguée",
        "cardId": "fr-classroom-l08-02"
      },
      {
        "fr": "J'ai mal à la tête.",
        "en": "I have a headache.",
        "zh": "我头疼。",
        "speaker": "",
        "say": "J'ai mal à la tête.",
        "cardId": "fr-classroom-l08-03"
      },
      {
        "fr": "J'ai mal à la gorge.",
        "en": "I have a sore throat.",
        "zh": "我喉咙疼。",
        "speaker": "",
        "say": "J'ai mal à la gorge.",
        "cardId": "fr-classroom-l08-04"
      },
      {
        "fr": "Je ne sais pas.",
        "en": "I don't know.",
        "zh": "我不知道。",
        "speaker": "",
        "say": "Je ne sais pas.",
        "cardId": "fr-classroom-l08-05"
      },
      {
        "fr": "Va chez le médecin !",
        "en": "Go see a doctor!",
        "zh": "去看医生吧！",
        "speaker": "",
        "say": "Va chez le médecin !",
        "cardId": "fr-classroom-l08-06"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Learn both sentences as complete expressions. J'ai mal à la… introduces the part that hurts in these examples. Other body parts may require a different article or preposition.",
      "zh": "把两句话作为整体学习。本课的 J'ai mal à la… 引出疼痛部位。其他身体部位可能使用不同冠词或介词，本课不展开。"
    },
    "grammarTitle": {
      "en": "Saying what hurts",
      "zh": "表达哪里疼"
    },
    "examples": [
      {
        "fr": "J'ai mal à la tête.",
        "en": "I have a headache.",
        "zh": "我头疼。",
        "speaker": ""
      },
      {
        "fr": "J'ai mal à la gorge.",
        "en": "I have a sore throat.",
        "zh": "我喉咙疼。",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which reply says that you are not feeling well?",
          "zh": "哪句表示自己不太舒服？"
        },
        "options": [
          {
            "fr": "Ça ne va pas."
          },
          {
            "fr": "Ça va ?"
          },
          {
            "fr": "Bonne idée !"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Ça ne va pas is a negative reply to Ça va ?",
          "zh": "Ça ne va pas 是对 Ça va ? 的否定回应。"
        },
        "pronunciation": "Ça ne va pas."
      },
      {
        "id": "q2",
        "question": {
          "en": "Listen and choose the symptom.",
          "zh": "听音选择症状。"
        },
        "options": [
          {
            "en": "A headache",
            "zh": "头疼"
          },
          {
            "en": "A sore throat",
            "zh": "喉咙疼"
          },
          {
            "en": "Tiredness",
            "zh": "疲劳"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "J'ai mal à la tête means I have a headache.",
          "zh": "J'ai mal à la tête 表示头疼。"
        },
        "listening": "J'ai mal à la tête."
      },
      {
        "id": "q3",
        "question": {
          "en": "Which means 'I have a sore throat'?",
          "zh": "哪句表示喉咙疼？"
        },
        "options": [
          {
            "fr": "Je suis fatiguée."
          },
          {
            "fr": "J'ai mal à la tête."
          },
          {
            "fr": "J'ai mal à la gorge."
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "J'ai mal à la gorge describes a sore throat.",
          "zh": "J'ai mal à la gorge 表示喉咙疼。"
        },
        "pronunciation": "J'ai mal à la gorge."
      },
      {
        "id": "q4",
        "question": {
          "en": "How does Anna say she is tired?",
          "zh": "Anna 怎样说自己累了？"
        },
        "options": [
          {
            "fr": "Je ne sais pas."
          },
          {
            "fr": "Je suis fatiguée."
          },
          {
            "fr": "Ça va ?"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Fatigué(e) means tired. Anna uses the feminine form fatiguée with Je suis, which you learned in Lesson 01.",
          "zh": "fatigué(e) 表示疲倦的。Anna 使用阴性 fatiguée，并复用第01课学过的 Je suis，组成“我累了”。"
        },
        "pronunciation": "Je suis fatiguée."
      },
      {
        "id": "q5",
        "question": {
          "en": "What do you say when you don't know?",
          "zh": "不知道时怎么说？"
        },
        "options": [
          {
            "fr": "Je ne sais pas."
          },
          {
            "fr": "Je voudrais…"
          },
          {
            "fr": "C'est tout."
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Je ne sais pas means I don't know.",
          "zh": "Je ne sais pas 表示我不知道。"
        },
        "pronunciation": "Je ne sais pas."
      },
      {
        "id": "q6",
        "question": {
          "en": "Listen: what does Thomas suggest?",
          "zh": "听音：Thomas 建议做什么？"
        },
        "options": [
          {
            "en": "Have coffee.",
            "zh": "喝咖啡。"
          },
          {
            "en": "Go dancing.",
            "zh": "去跳舞。"
          },
          {
            "en": "See a doctor.",
            "zh": "去看医生。"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Va chez le médecin ! is advice to see a doctor.",
          "zh": "Va chez le médecin ! 表示去看医生的建议。"
        },
        "listening": "Va chez le médecin !"
      }
    ],
    "speaking": [
      {
        "en": "A friend asks how you are. Say you are not feeling well and describe your symptoms. Then practise the advice.",
        "zh": "朋友问你近况时，说自己不舒服并描述症状。再练习说出建议。"
      }
    ],
    "demo": [
      "Ça ne va pas.",
      "J'ai mal à la tête.",
      "J'ai mal à la gorge.",
      "Je suis fatiguée.",
      "Va chez le médecin !"
    ],
    "phonetics": {
      "en": "The ê in tête is an open vowel, similar to the vowel in English bed. Keep it a single vowel.",
      "zh": "tête 的 ê 类似英语 bed 中的元音，保持单元音，不要读成两个音。"
    },
    "sound": "ê /ɛ/",
    "samples": [
      "tête"
    ],
    "level": "A1 入门"
  },
  {
    "id": "09",
    "title": "Un ticket, s'il vous plaît.",
    "topic": {
      "en": "At the ticket counter",
      "zh": "在售票柜台"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can buy a metro ticket, ask the price and ask where a metro station is.",
      "zh": "我能购买地铁票、询问价格，并询问地铁站的位置。"
    },
    "scene": {
      "en": "Anna buys a ticket at a transport service desk outside a metro station, then asks where the station is.",
      "zh": "Anna 在地铁站外的交通服务柜台买票，然后询问地铁站在哪里。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "Au guichet",
        "en": "At the ticket counter",
        "zh": "在售票柜台",
        "lines": [
          {
            "fr": "Bonjour !",
            "en": "Hello!",
            "zh": "您好！",
            "speaker": "Agent"
          },
          {
            "fr": "Bonjour ! Je voudrais un ticket pour le métro, s'il vous plaît.",
            "en": "Hello! I'd like a metro ticket, please.",
            "zh": "您好！我想买一张地铁票，谢谢。",
            "speaker": "Anna"
          },
          {
            "fr": "Un seul ticket ?",
            "en": "Just one ticket?",
            "zh": "只要一张票吗？",
            "speaker": "Agent"
          },
          {
            "fr": "Oui. C'est aussi pour le bus ?",
            "en": "Yes. Is it also valid for the bus?",
            "zh": "是的。这张也能坐公交车吗？",
            "speaker": "Anna"
          },
          {
            "fr": "Oui, bien sûr.",
            "en": "Yes, of course.",
            "zh": "是的，当然。",
            "speaker": "Agent"
          },
          {
            "fr": "C'est combien ?",
            "en": "How much is it?",
            "zh": "多少钱？",
            "speaker": "Anna"
          },
          {
            "fr": "Deux euros.",
            "en": "Two euros.",
            "zh": "两欧元。",
            "speaker": "Agent"
          },
          {
            "fr": "Voilà. Merci !",
            "en": "Here you go. Thank you!",
            "zh": "给您。谢谢！",
            "speaker": "Anna"
          },
          {
            "fr": "Pardon, où est la station de métro ?",
            "en": "Excuse me, where is the metro station?",
            "zh": "不好意思，地铁站在哪里？",
            "speaker": "Anna"
          },
          {
            "fr": "Tout droit, puis à droite.",
            "en": "Straight ahead, then to the right.",
            "zh": "一直走，然后右转。",
            "speaker": "Agent"
          },
          {
            "fr": "Merci beaucoup. Au revoir !",
            "en": "Thank you very much. Goodbye!",
            "zh": "非常感谢。再见！",
            "speaker": "Anna"
          },
          {
            "fr": "Au revoir !",
            "en": "Goodbye!",
            "zh": "再见！",
            "speaker": "Agent"
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_09_dialogue.mp3",
        "type": "dialogue"
      }
    ],
    "vocabulary": [
      {
        "fr": "un ticket",
        "en": "a ticket (local transport)",
        "zh": "一张车票（地铁/公交）",
        "speaker": "",
        "say": "un ticket",
        "cardId": "fr-classroom-l09-01"
      },
      {
        "fr": "le métro",
        "en": "the metro",
        "zh": "地铁",
        "speaker": "",
        "say": "le métro",
        "cardId": "fr-classroom-l09-02"
      },
      {
        "fr": "le bus",
        "en": "the bus",
        "zh": "公交车",
        "speaker": "",
        "say": "le bus",
        "cardId": "fr-classroom-l09-03"
      },
      {
        "fr": "C'est combien ?",
        "en": "How much is it?",
        "zh": "多少钱？",
        "speaker": "",
        "say": "C'est combien ?",
        "cardId": "fr-classroom-l09-04"
      },
      {
        "fr": "euro",
        "en": "euro",
        "zh": "欧元",
        "speaker": "",
        "say": "euro",
        "cardId": "fr-classroom-l09-05"
      },
      {
        "fr": "Où est… ?",
        "en": "Where is…?",
        "zh": "……在哪里？",
        "speaker": "",
        "say": "Où est la station de métro ?",
        "cardId": "fr-classroom-l09-06"
      }
    ],
    "helpRows": [],
    "grammar": {
      "en": "Use Où est + a singular place to ask its location. Learn la station de métro as part of this example. Pardon makes the question polite.",
      "zh": "用 Où est + 单数地点询问位置。把 la station de métro 随例句整体学习。Pardon 使问句更礼貌。"
    },
    "grammarTitle": {
      "en": "Asking where something is",
      "zh": "询问位置"
    },
    "examples": [
      {
        "fr": "Où est la station de métro ?",
        "en": "Where is the metro station?",
        "zh": "地铁站在哪里？",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "Which is a ticket for local transport?",
          "zh": "哪个词表示地铁或公交车票？"
        },
        "options": [
          {
            "fr": "un ticket"
          },
          {
            "fr": "le bus"
          },
          {
            "fr": "le métro"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Un ticket means a ticket in this transport situation.",
          "zh": "un ticket 在本课交通语境中表示一张车票。"
        },
        "pronunciation": "un ticket"
      },
      {
        "id": "q2",
        "question": {
          "en": "Which word means the metro?",
          "zh": "哪个词表示地铁？"
        },
        "options": [
          {
            "fr": "le bus"
          },
          {
            "fr": "le métro"
          },
          {
            "fr": "euro"
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Le métro means the metro.",
          "zh": "le métro 表示地铁。"
        },
        "pronunciation": "le métro"
      },
      {
        "id": "q3",
        "question": {
          "en": "Which word means the bus?",
          "zh": "哪个词表示公交车？"
        },
        "options": [
          {
            "fr": "un ticket"
          },
          {
            "fr": "le métro"
          },
          {
            "fr": "le bus"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Le bus means the bus.",
          "zh": "le bus 表示公交车。"
        },
        "pronunciation": "le bus"
      },
      {
        "id": "q4",
        "question": {
          "en": "How do you ask the price?",
          "zh": "怎样询问价格？"
        },
        "options": [
          {
            "fr": "Où est… ?"
          },
          {
            "fr": "C'est combien ?"
          },
          {
            "fr": "Je ne sais pas."
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "C'est combien ? asks how much something costs.",
          "zh": "C'est combien ? 用于询问价格。"
        },
        "pronunciation": "C'est combien ?"
      },
      {
        "id": "q5",
        "question": {
          "en": "Listen: how much is the ticket?",
          "zh": "听音：车票多少钱？"
        },
        "options": [
          {
            "en": "One euro",
            "zh": "一欧元"
          },
          {
            "en": "Six euros",
            "zh": "六欧元"
          },
          {
            "en": "Two euros",
            "zh": "两欧元"
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Deux euros means two euros.",
          "zh": "Deux euros 表示两欧元。"
        },
        "listening": "Deux euros."
      },
      {
        "id": "q6",
        "question": {
          "en": "Which question asks where the metro station is?",
          "zh": "哪句询问地铁站在哪里？"
        },
        "options": [
          {
            "fr": "Où est la station de métro ?"
          },
          {
            "fr": "C'est combien ?"
          },
          {
            "fr": "Je voudrais un ticket."
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Où est… ? asks where a place is.",
          "zh": "Où est… ? 询问地点在哪里。"
        },
        "pronunciation": "Où est la station de métro ?"
      }
    ],
    "speaking": [
      {
        "en": "Buy a metro ticket politely, ask its price, then ask where the station is.",
        "zh": "礼貌购买一张地铁票，询问价格，再询问地铁站在哪里。"
      }
    ],
    "demo": [
      "Bonjour !",
      "Je voudrais un ticket pour le métro, s'il vous plaît.",
      "C'est combien ?",
      "Pardon, où est la station de métro ?",
      "Merci !"
    ],
    "phonetics": {
      "en": "For the u in bus, keep your tongue forward while rounding your lips. In vous, keep your lips rounded but move your tongue back.",
      "zh": "bus 的 u 发音时舌头靠前、嘴唇收圆；vous 的 ou 同样圆唇，但舌头靠后。"
    },
    "sound": "/y/ and /u/",
    "samples": [
      "bus",
      "vous"
    ],
    "level": "A1 入门"
  },
  {
    "id": "10",
    "title": "Le journal d'Anna",
    "topic": {
      "en": "Anna's diary",
      "zh": "Anna 的日记"
    },
    "minutes": "10–15",
    "timingNote": "",
    "objective": {
      "en": "I can understand a short diary about someone's day, recognise familiar expressions in a new context and say a few simple sentences about my own day.",
      "zh": "我能读懂一篇简单的日记，在新语境中识别已学表达，并用几句话描述自己的一天。"
    },
    "scene": {
      "en": "Anna writes about a pleasant Saturday in Lyon: lunch in the park, a museum visit with Camille and a quiet evening at home.",
      "zh": "Anna 记录了自己在里昂愉快的周六：在公园吃午餐，和 Camille 参观博物馆，晚上在家享受安静的时光。"
    },
    "readings": [
      {
        "id": "scene1",
        "title": "Le journal d'Anna",
        "en": "Anna's diary",
        "zh": "Anna 的日记",
        "lines": [
          {
            "fr": "Samedi",
            "en": "Saturday",
            "zh": "星期六",
            "speaker": ""
          },
          {
            "fr": "Il fait beau aujourd'hui !",
            "en": "The weather is lovely today!",
            "zh": "今天天气真好！",
            "speaker": ""
          },
          {
            "fr": "À midi, je mange une salade et un sandwich au parc.",
            "en": "At noon, I eat a salad and a sandwich in the park.",
            "zh": "中午，我在公园吃沙拉和三明治。",
            "speaker": ""
          },
          {
            "fr": "L'après-midi, je visite le musée des Beaux-Arts de Lyon avec Camille.",
            "en": "In the afternoon, I visit the Lyon Museum of Fine Arts with Camille.",
            "zh": "下午，我和 Camille 一起参观里昂美术馆。",
            "speaker": ""
          },
          {
            "fr": "Ce soir, je reste à la maison.",
            "en": "This evening, I stay at home.",
            "zh": "今晚，我待在家里。",
            "speaker": ""
          },
          {
            "fr": "Je lis un livre et j'écoute de la musique.",
            "en": "I read a book and listen to music.",
            "zh": "我读一本书，听听音乐。",
            "speaker": ""
          },
          {
            "fr": "J'adore ma vie à Lyon !",
            "en": "I love my life in Lyon!",
            "zh": "我太喜欢在里昂的生活了！",
            "speaker": ""
          }
        ],
        "audio": "assets/fr-mp3/french_lesson_10_dialogue.mp3",
        "type": "passage"
      }
    ],
    "vocabulary": [
      {
        "fr": "Il fait beau.",
        "en": "The weather is nice.",
        "zh": "天气很好。",
        "speaker": "",
        "say": "Il fait beau.",
        "cardId": "fr-classroom-l06-02"
      },
      {
        "fr": "À… heure(s).",
        "en": "At… o'clock.",
        "zh": "在……点。",
        "speaker": "",
        "say": "À six heures.",
        "cardId": "fr-classroom-l05-03"
      },
      {
        "fr": "la musique",
        "en": "music",
        "zh": "音乐",
        "speaker": "",
        "say": "la musique",
        "cardId": "fr-classroom-l07-04"
      },
      {
        "fr": "J'adore…",
        "en": "I love…",
        "zh": "我特别喜欢……",
        "speaker": "",
        "say": "J'adore la danse !",
        "cardId": "fr-classroom-l07-03"
      }
    ],
    "helpRows": [
      {
        "fr": "samedi",
        "en": "Saturday",
        "zh": "星期六",
        "speaker": ""
      },
      {
        "fr": "aujourd'hui",
        "en": "today",
        "zh": "今天",
        "speaker": ""
      },
      {
        "fr": "à midi",
        "en": "at noon",
        "zh": "中午",
        "speaker": ""
      },
      {
        "fr": "une salade",
        "en": "a salad",
        "zh": "一份沙拉",
        "speaker": ""
      },
      {
        "fr": "un sandwich",
        "en": "a sandwich",
        "zh": "一个三明治",
        "speaker": ""
      },
      {
        "fr": "l'après-midi",
        "en": "the afternoon",
        "zh": "下午",
        "speaker": ""
      },
      {
        "fr": "visiter",
        "en": "to visit",
        "zh": "参观",
        "speaker": ""
      },
      {
        "fr": "un musée",
        "en": "a museum",
        "zh": "博物馆",
        "speaker": ""
      },
      {
        "fr": "au parc",
        "en": "in / at the park",
        "zh": "在公园",
        "speaker": ""
      },
      {
        "fr": "avec",
        "en": "with",
        "zh": "和……一起",
        "speaker": ""
      },
      {
        "fr": "ce soir",
        "en": "this evening",
        "zh": "今晚",
        "speaker": ""
      },
      {
        "fr": "rester à la maison",
        "en": "to stay at home",
        "zh": "待在家里",
        "speaker": ""
      },
      {
        "fr": "lire (je lis)",
        "en": "to read (I read)",
        "zh": "阅读（我读）",
        "speaker": ""
      },
      {
        "fr": "un livre",
        "en": "a book",
        "zh": "一本书",
        "speaker": ""
      },
      {
        "fr": "écouter (j'écoute)",
        "en": "to listen to (I listen to)",
        "zh": "听（我听）",
        "speaker": ""
      },
      {
        "fr": "ma vie",
        "en": "my life",
        "zh": "我的生活",
        "speaker": ""
      }
    ],
    "grammar": {
      "en": "You already know how to say when something happens with À… heure(s). In a diary, time expressions such as à midi, l'après-midi and ce soir help organise the day. Anna uses je (or j' before a vowel in j'écoute and j'adore) to talk about her own activities. Read each expression as a whole; you do not need to memorise new verb forms.",
      "zh": "你已经学过用 À… heure(s) 表达某事发生的时间。在日记中，à midi、l'après-midi 和 ce soir 等时间表达可以帮助我们按顺序描述一天。Anna 使用 je 来描述自己的活动；在 j'écoute 和 j'adore 中，je 遇元音省音为 j'。整体理解例句即可，不需要背诵新动词变位。"
    },
    "grammarTitle": {
      "en": "Talking about your day",
      "zh": "描述一天"
    },
    "examples": [
      {
        "fr": "À une heure, on mange.",
        "en": "At one o'clock, we eat.",
        "zh": "一点钟，我们吃饭。",
        "speaker": ""
      },
      {
        "fr": "À midi, je mange une salade.",
        "en": "At noon, I eat a salad.",
        "zh": "中午，我吃一份沙拉。",
        "speaker": ""
      },
      {
        "fr": "L'après-midi, je visite le musée.",
        "en": "In the afternoon, I visit the museum.",
        "zh": "下午，我参观博物馆。",
        "speaker": ""
      },
      {
        "fr": "Ce soir, je reste à la maison.",
        "en": "This evening, I stay at home.",
        "zh": "今晚，我待在家里。",
        "speaker": ""
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "question": {
          "en": "How do you introduce yourself by name?",
          "zh": "怎样介绍自己的名字？"
        },
        "options": [
          {
            "fr": "Je voudrais…"
          },
          {
            "fr": "Je m'appelle Anna."
          },
          {
            "fr": "Je ne sais pas."
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "Je m'appelle Anna means My name is Anna.",
          "zh": "Je m'appelle Anna 表示我叫 Anna。"
        }
      },
      {
        "id": "q2",
        "question": {
          "en": "You want a croissant at a bakery. What do you say?",
          "zh": "你想在面包店买一个可颂，应该怎么说？"
        },
        "options": [
          {
            "fr": "C'est tout."
          },
          {
            "fr": "Où est le métro ?"
          },
          {
            "fr": "Je voudrais un croissant, s'il vous plaît."
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Je voudrais… and s'il vous plaît are useful for ordering politely.",
          "zh": "Je voudrais… 和 s'il vous plaît 可以用来礼貌点单。"
        }
      },
      {
        "id": "q3",
        "question": {
          "en": "Listen: how old is Moka?",
          "zh": "听音：Moka 几岁了？"
        },
        "options": [
          {
            "en": "Three years old",
            "zh": "三岁"
          },
          {
            "en": "Two years old",
            "zh": "两岁"
          },
          {
            "en": "Six years old",
            "zh": "六岁"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Il a trois ans means He is three years old.",
          "zh": "Il a trois ans 表示它三岁了。"
        },
        "listening": "Il a trois ans."
      },
      {
        "id": "q4",
        "question": {
          "en": "Which sentence means I have a headache?",
          "zh": "哪句话表示我头疼？"
        },
        "options": [
          {
            "fr": "Je suis fatiguée."
          },
          {
            "fr": "J'ai mal à la tête."
          },
          {
            "fr": "J'ai mal à la gorge."
          }
        ],
        "answer": 1,
        "feedback": {
          "en": "J'ai mal à la tête means I have a headache.",
          "zh": "J'ai mal à la tête 表示我头疼。"
        }
      },
      {
        "id": "q5",
        "question": {
          "en": "Read Anna's diary. What is the weather like?",
          "zh": "阅读 Anna 的日记。今天天气怎么样？"
        },
        "options": [
          {
            "fr": "Il pleut."
          },
          {
            "fr": "Il fait froid."
          },
          {
            "fr": "Il fait beau."
          }
        ],
        "answer": 2,
        "feedback": {
          "en": "Anna writes Il fait beau aujourd'hui ! The weather is lovely.",
          "zh": "Anna 写道 Il fait beau aujourd'hui ! 今天天气很好。"
        }
      },
      {
        "id": "q6",
        "question": {
          "en": "Read Anna's diary. What does she do in the evening?",
          "zh": "阅读 Anna 的日记。她晚上做什么？"
        },
        "options": [
          {
            "en": "She reads a book and listens to music.",
            "zh": "她读书、听音乐。"
          },
          {
            "en": "She visits the museum with Camille.",
            "zh": "她和 Camille 参观博物馆。"
          },
          {
            "en": "She eats lunch in the park.",
            "zh": "她在公园吃午饭。"
          }
        ],
        "answer": 0,
        "feedback": {
          "en": "Ce soir, je reste à la maison. Je lis un livre et j'écoute de la musique. Anna spends the evening at home.",
          "zh": "今晚 Anna 待在家里，读书、听音乐。"
        }
      }
    ],
    "speaking": [
      {
        "en": "Imagine you are writing your own short diary. Say two or three sentences about the weather, your day or something you like. You can use words from the previous lessons or copy a pattern from Anna's diary.",
        "zh": "想象你在写自己的小日记，用两三句话描述天气、一天的活动或自己喜欢的事物。可以使用前几课学过的表达，也可以模仿 Anna 的日记。"
      }
    ],
    "demo": [
      "Il fait beau aujourd'hui !",
      "À une heure, on mange.",
      "J'adore la musique."
    ],
    "phonetics": {
      "en": "In musique, the u has the same vowel sound as bus. In vous, the ou is pronounced with the tongue further back. Listen and repeat.",
      "zh": "musique 中的 u 与 bus 中的 u 发音相同；vous 中的 ou 发音时舌头更靠后。听后跟读。"
    },
    "sound": "Listen again: /y/ and /u/ · 复习圆唇元音",
    "samples": [
      "bus",
      "musique",
      "vous"
    ],
    "level": "综合复习"
  }
]);
frenchCourse.totalLessons=10;
frenchCourse.level="Pre-A1 → A1";
frenchLessonCards.push(...[
  {
    "id": "fr-classroom-l02-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Comment tu t'appelles ?",
    "level": "Pre-A1",
    "en": "What's your name?",
    "zh": "你叫什么名字？",
    "pos": "expression",
    "ipa": "kɔ.mɑ̃ ty ta.pɛl",
    "sentence": "Salut ! ___",
    "clozeAnswer": "Comment tu t'appelles ?",
    "exampleEn": "Hi! What's your name?",
    "exampleZh": "嗨！你叫什么名字？",
    "note": ""
  },
  {
    "id": "fr-classroom-l02-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Et toi ?",
    "level": "Pre-A1",
    "en": "And you?",
    "zh": "你呢？",
    "pos": "expression",
    "ipa": "e twa",
    "sentence": "Je m'appelle Anna. ___",
    "clozeAnswer": "Et toi ?",
    "exampleEn": "My name is Anna. And you?",
    "exampleZh": "我叫 Anna。你呢？",
    "note": ""
  },
  {
    "id": "fr-classroom-l02-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Enchanté !",
    "level": "Pre-A1",
    "en": "Nice to meet you!",
    "zh": "很高兴认识你！（男／女）",
    "pos": "expression",
    "ipa": "ɑ̃.ʃɑ̃.te",
    "sentence": "Je m'appelle Thomas. ___",
    "clozeAnswer": "Enchanté !",
    "exampleEn": "My name is Thomas. Nice to meet you!",
    "exampleZh": "我叫 Thomas。很高兴认识你！",
    "note": "Enchanté ! / Enchantée !"
  },
  {
    "id": "fr-classroom-l02-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Tu viens d'où ?",
    "level": "Pre-A1",
    "en": "Where are you from?",
    "zh": "你来自哪里？",
    "pos": "expression",
    "ipa": "ty vjɛ̃ du",
    "sentence": "Anna : ___",
    "clozeAnswer": "Tu viens d'où ?",
    "exampleEn": "Where are you from?",
    "exampleZh": "你来自哪里？",
    "note": ""
  },
  {
    "id": "fr-classroom-l02-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Je viens de Chine.",
    "level": "Pre-A1",
    "en": "I'm from China.",
    "zh": "我来自中国。",
    "pos": "expression",
    "ipa": "ʒə vjɛ̃ də ʃin",
    "sentence": "___ Et toi ?",
    "clozeAnswer": "Je viens de Chine.",
    "exampleEn": "I'm from China. And you?",
    "exampleZh": "我来自中国。你呢？",
    "note": "Je viens de…"
  },
  {
    "id": "fr-classroom-l03-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Je voudrais deux croissants.",
    "level": "Pre-A1",
    "en": "I'd like two croissants.",
    "zh": "我想要两个可颂。",
    "pos": "expression",
    "ipa": "ʒə vu.dʁɛ dø kʁwa.sɑ̃",
    "sentence": "Anna : ___",
    "clozeAnswer": "Je voudrais deux croissants.",
    "exampleEn": "I'd like two croissants.",
    "exampleZh": "我想要两个可颂。",
    "note": "Je voudrais…"
  },
  {
    "id": "fr-classroom-l03-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "un croissant",
    "level": "Pre-A1",
    "en": "a croissant",
    "zh": "一个可颂",
    "pos": "noun",
    "ipa": "œ̃ kʁwa.sɑ̃",
    "sentence": "C'est ___.",
    "clozeAnswer": "un croissant",
    "exampleEn": "It's a croissant.",
    "exampleZh": "这是一个可颂。",
    "note": ""
  },
  {
    "id": "fr-classroom-l03-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "une baguette",
    "level": "Pre-A1",
    "en": "a baguette",
    "zh": "一根法棍",
    "pos": "noun",
    "ipa": "yn ba.ɡɛt",
    "sentence": "Bonjour ! Je voudrais deux croissants et ___, s'il vous plaît.",
    "clozeAnswer": "une baguette",
    "exampleEn": "Hello! I'd like two croissants and a baguette, please.",
    "exampleZh": "您好！我想要两个可颂和一根法棍，谢谢。",
    "note": ""
  },
  {
    "id": "fr-classroom-l03-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "deux",
    "level": "Pre-A1",
    "en": "two",
    "zh": "二",
    "pos": "numeral",
    "ipa": "dø",
    "sentence": "Bonjour ! Je voudrais ___ croissants et une baguette, s'il vous plaît.",
    "clozeAnswer": "deux",
    "exampleEn": "Hello! I'd like two croissants and a baguette, please.",
    "exampleZh": "您好！我想要两个可颂和一根法棍，谢谢。",
    "note": ""
  },
  {
    "id": "fr-classroom-l03-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "S'il vous plaît.",
    "level": "Pre-A1",
    "en": "Please (polite)",
    "zh": "请（礼貌用语）",
    "pos": "expression",
    "ipa": "sil vu plɛ",
    "sentence": "Bonjour ! Je voudrais deux croissants et une baguette, ___",
    "clozeAnswer": "S'il vous plaît.",
    "exampleEn": "Hello! I'd like two croissants and a baguette, please.",
    "exampleZh": "您好！我想要两个可颂和一根法棍，谢谢。",
    "note": ""
  },
  {
    "id": "fr-classroom-l03-06",
    "language": "fr",
    "source": "课堂词汇",
    "term": "C'est tout.",
    "level": "Pre-A1",
    "en": "That's all.",
    "zh": "就这些。",
    "pos": "expression",
    "ipa": "sɛ tu",
    "sentence": "Oui, ___",
    "clozeAnswer": "C'est tout.",
    "exampleEn": "Yes, that's all.",
    "exampleZh": "对，就这些。",
    "note": ""
  },
  {
    "id": "fr-classroom-l04-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Voici Moka.",
    "level": "Pre-A1",
    "en": "Here's Moka.",
    "zh": "这是 Moka。",
    "pos": "expression",
    "ipa": "vwa.si mɔ.ka",
    "sentence": "Anna : ___",
    "clozeAnswer": "Voici Moka.",
    "exampleEn": "Here's Moka.",
    "exampleZh": "这是 Moka。",
    "note": "Voici…"
  },
  {
    "id": "fr-classroom-l04-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "un chat",
    "level": "Pre-A1",
    "en": "a cat",
    "zh": "一只猫",
    "pos": "noun",
    "ipa": "œ̃ ʃa",
    "sentence": "C'est ___.",
    "clozeAnswer": "un chat",
    "exampleEn": "It's a cat.",
    "exampleZh": "这是一只猫。",
    "note": ""
  },
  {
    "id": "fr-classroom-l04-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il s'appelle Moka.",
    "level": "Pre-A1",
    "en": "His name is Moka.",
    "zh": "它叫 Moka。",
    "pos": "expression",
    "ipa": "il sa.pɛl mɔ.ka",
    "sentence": "Oui, ___",
    "clozeAnswer": "Il s'appelle Moka.",
    "exampleEn": "Yes, his name is Moka.",
    "exampleZh": "对，它叫 Moka。",
    "note": "Il s'appelle…"
  },
  {
    "id": "fr-classroom-l04-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il a trois ans.",
    "level": "Pre-A1",
    "en": "He is three years old.",
    "zh": "它三岁了。",
    "pos": "expression",
    "ipa": "il a tʁwa.zɑ̃",
    "sentence": "Anna : ___",
    "clozeAnswer": "Il a trois ans.",
    "exampleEn": "He is three years old.",
    "exampleZh": "它三岁了。",
    "note": "Il a… ans."
  },
  {
    "id": "fr-classroom-l04-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "mignon",
    "level": "Pre-A1",
    "en": "cute",
    "zh": "可爱的",
    "pos": "adjective",
    "ipa": "mi.ɲɔ̃",
    "sentence": "Oh, il est ___ ! Moka, c'est son nom ?",
    "clozeAnswer": "mignon",
    "exampleEn": "Oh, he's cute! Moka, is that his name?",
    "exampleZh": "哦，它好可爱！Moka 是它的名字吗？",
    "note": ""
  },
  {
    "id": "fr-classroom-l04-06",
    "language": "fr",
    "source": "课堂词汇",
    "term": "gentil",
    "level": "Pre-A1",
    "en": "gentle; friendly",
    "zh": "温顺的；友善的",
    "pos": "adjective",
    "ipa": "ʒɑ̃.ti",
    "sentence": "Il est ___ ?",
    "clozeAnswer": "gentil",
    "exampleEn": "Is he friendly?",
    "exampleZh": "它温顺吗？",
    "note": ""
  },
  {
    "id": "fr-classroom-l05-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Quelle heure est-il ?",
    "level": "Pre-A1",
    "en": "What time is it?",
    "zh": "几点了？",
    "pos": "expression",
    "ipa": "kɛ.lœ.ʁɛ.til",
    "sentence": "Anna : ___",
    "clozeAnswer": "Quelle heure est-il ?",
    "exampleEn": "What time is it?",
    "exampleZh": "几点了？",
    "note": ""
  },
  {
    "id": "fr-classroom-l05-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il est une heure.",
    "level": "Pre-A1",
    "en": "It's one o'clock.",
    "zh": "现在一点。",
    "pos": "expression",
    "ipa": "il ɛ ty.nœʁ",
    "sentence": "___ On mange ?",
    "clozeAnswer": "Il est une heure.",
    "exampleEn": "It's one o'clock. Shall we eat?",
    "exampleZh": "一点了。我们吃饭吧？",
    "note": "Il est… heure(s)."
  },
  {
    "id": "fr-classroom-l05-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "À six heures.",
    "level": "Pre-A1",
    "en": "At six o'clock.",
    "zh": "六点钟。",
    "pos": "expression",
    "ipa": "a si.zœʁ",
    "sentence": "Anna : ___",
    "clozeAnswer": "À six heures.",
    "exampleEn": "At six o'clock.",
    "exampleZh": "六点钟。",
    "note": "À… heure(s)."
  },
  {
    "id": "fr-classroom-l05-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "On se retrouve à quelle heure ?",
    "level": "Pre-A1",
    "en": "What time shall we meet?",
    "zh": "我们几点见面？",
    "pos": "expression",
    "ipa": "ɔ̃ sə ʁə.tʁuv a kɛ.lœʁ",
    "sentence": "Et ce soir, ___",
    "clozeAnswer": "On se retrouve à quelle heure ?",
    "exampleEn": "And this evening, what time shall we meet?",
    "exampleZh": "那今晚我们几点见面？",
    "note": ""
  },
  {
    "id": "fr-classroom-l05-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Bonne idée !",
    "level": "Pre-A1",
    "en": "Good idea!",
    "zh": "好主意！",
    "pos": "expression",
    "ipa": "bɔ.ni.de",
    "sentence": "Anna : ___",
    "clozeAnswer": "Bonne idée !",
    "exampleEn": "Good idea!",
    "exampleZh": "好主意！",
    "note": ""
  },
  {
    "id": "fr-classroom-l06-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il pleut.",
    "level": "Pre-A1",
    "en": "It's raining.",
    "zh": "下雨了。",
    "pos": "expression",
    "ipa": "il plø",
    "sentence": "Anna : ___",
    "clozeAnswer": "Il pleut.",
    "exampleEn": "It's raining.",
    "exampleZh": "下雨了。",
    "note": ""
  },
  {
    "id": "fr-classroom-l06-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il fait beau.",
    "level": "Pre-A1",
    "en": "The weather is nice.",
    "zh": "天气很好。",
    "pos": "expression",
    "ipa": "il fɛ bo",
    "sentence": "Anna : ___",
    "clozeAnswer": "Il fait beau.",
    "exampleEn": "The weather is nice.",
    "exampleZh": "天气很好。",
    "note": ""
  },
  {
    "id": "fr-classroom-l06-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il fait froid.",
    "level": "Pre-A1",
    "en": "It's cold.",
    "zh": "天气冷。",
    "pos": "expression",
    "ipa": "il fɛ fʁwa",
    "sentence": "Bonne idée, mais ___",
    "clozeAnswer": "Il fait froid.",
    "exampleEn": "Good idea, but it's cold.",
    "exampleZh": "好主意，但是天气有点冷。",
    "note": ""
  },
  {
    "id": "fr-classroom-l06-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Il fait chaud.",
    "level": "Pre-A1",
    "en": "It's hot or warm.",
    "zh": "天气热；很暖和。",
    "pos": "expression",
    "ipa": "il fɛ ʃo",
    "sentence": "Anna : ___",
    "clozeAnswer": "Il fait chaud.",
    "exampleEn": "It's hot or warm.",
    "exampleZh": "天气热；很暖和。",
    "note": ""
  },
  {
    "id": "fr-classroom-l06-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "On va au parc ?",
    "level": "Pre-A1",
    "en": "Shall we go to the park?",
    "zh": "我们去公园吗？",
    "pos": "expression",
    "ipa": "ɔ̃ va o paʁk",
    "sentence": "Il fait beau aujourd'hui ! ___",
    "clozeAnswer": "On va au parc ?",
    "exampleEn": "The weather is nice today! Shall we go to the park?",
    "exampleZh": "今天天气真好！去公园吗？",
    "note": "On va… ?"
  },
  {
    "id": "fr-classroom-l06-06",
    "language": "fr",
    "source": "课堂词汇",
    "term": "S'il te plaît.",
    "level": "Pre-A1",
    "en": "Please (informal)",
    "zh": "请（熟人之间）",
    "pos": "expression",
    "ipa": "sil tə plɛ",
    "sentence": "Anna : ___",
    "clozeAnswer": "S'il te plaît.",
    "exampleEn": "Please (informal)",
    "exampleZh": "请（熟人之间）",
    "note": ""
  },
  {
    "id": "fr-classroom-l07-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "J'aime le cinéma.",
    "level": "Pre-A1",
    "en": "I like going to the cinema.",
    "zh": "我喜欢看电影。",
    "pos": "expression",
    "ipa": "ʒɛm lə si.ne.ma",
    "sentence": "Moi aussi. ___",
    "clozeAnswer": "J'aime le cinéma.",
    "exampleEn": "Me too. I like cinema.",
    "exampleZh": "我也是。我喜欢电影。",
    "note": "J'aime…"
  },
  {
    "id": "fr-classroom-l07-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Je n'aime pas trop le cinéma.",
    "level": "Pre-A1",
    "en": "I don't really like the cinema.",
    "zh": "我不太喜欢看电影。",
    "pos": "expression",
    "ipa": "ʒə nɛm pa tʁo lə si.ne.ma",
    "sentence": "Moi, ___",
    "clozeAnswer": "Je n'aime pas trop le cinéma.",
    "exampleEn": "I don't really like cinema.",
    "exampleZh": "我不太喜欢电影。",
    "note": "Je n'aime pas trop…"
  },
  {
    "id": "fr-classroom-l07-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "J'adore la danse !",
    "level": "Pre-A1",
    "en": "I love dancing!",
    "zh": "我特别喜欢跳舞！",
    "pos": "expression",
    "ipa": "ʒa.dɔʁ la dɑ̃s",
    "sentence": "Anna : ___",
    "clozeAnswer": "J'adore la danse !",
    "exampleEn": "I love dancing!",
    "exampleZh": "我特别喜欢跳舞！",
    "note": "J'adore…"
  },
  {
    "id": "fr-classroom-l07-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "la musique",
    "level": "Pre-A1",
    "en": "music",
    "zh": "音乐",
    "pos": "noun",
    "ipa": "la my.zik",
    "sentence": "Tu aimes ___ ?",
    "clozeAnswer": "la musique",
    "exampleEn": "Do you like music?",
    "exampleZh": "你喜欢音乐吗？",
    "note": ""
  },
  {
    "id": "fr-classroom-l07-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "le cinéma",
    "level": "Pre-A1",
    "en": "cinema; movies",
    "zh": "电影",
    "pos": "noun",
    "ipa": "lə si.ne.ma",
    "sentence": "Moi aussi. J'aime ___.",
    "clozeAnswer": "le cinéma",
    "exampleEn": "Me too. I like cinema.",
    "exampleZh": "我也是。我喜欢电影。",
    "note": ""
  },
  {
    "id": "fr-classroom-l07-06",
    "language": "fr",
    "source": "课堂词汇",
    "term": "la danse",
    "level": "Pre-A1",
    "en": "dance; dancing",
    "zh": "舞蹈；跳舞",
    "pos": "noun",
    "ipa": "la dɑ̃s",
    "sentence": "Et ___ ?",
    "clozeAnswer": "la danse",
    "exampleEn": "What about dancing?",
    "exampleZh": "那舞蹈呢？",
    "note": ""
  },
  {
    "id": "fr-classroom-l08-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Ça ne va pas.",
    "level": "Pre-A1",
    "en": "I'm not feeling well.",
    "zh": "我不太舒服。",
    "pos": "expression",
    "ipa": "sa nə va pa",
    "sentence": "Non, ___ J'ai mal à la tête.",
    "clozeAnswer": "Ça ne va pas.",
    "exampleEn": "No, I'm not feeling well. I have a headache.",
    "exampleZh": "不，我不太舒服。我头疼。",
    "note": ""
  },
  {
    "id": "fr-classroom-l08-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "fatiguée",
    "level": "Pre-A1",
    "en": "tired",
    "zh": "疲倦的；累的",
    "pos": "adjective",
    "ipa": "fa.ti.ɡe",
    "sentence": "Tu es ___ ?",
    "clozeAnswer": "fatiguée",
    "exampleEn": "Are you tired?",
    "exampleZh": "你累吗？",
    "note": "fatigué(e)"
  },
  {
    "id": "fr-classroom-l08-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "J'ai mal à la tête.",
    "level": "Pre-A1",
    "en": "I have a headache.",
    "zh": "我头疼。",
    "pos": "expression",
    "ipa": "ʒe mal a la tɛt",
    "sentence": "Non, ça ne va pas. ___",
    "clozeAnswer": "J'ai mal à la tête.",
    "exampleEn": "No, I'm not feeling well. I have a headache.",
    "exampleZh": "不，我不太舒服。我头疼。",
    "note": ""
  },
  {
    "id": "fr-classroom-l08-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "J'ai mal à la gorge.",
    "level": "Pre-A1",
    "en": "I have a sore throat.",
    "zh": "我喉咙疼。",
    "pos": "expression",
    "ipa": "ʒe mal a la ɡɔʁʒ",
    "sentence": "Oui, je suis très fatiguée. Et ___",
    "clozeAnswer": "J'ai mal à la gorge.",
    "exampleEn": "Yes, I'm very tired. And I have a sore throat.",
    "exampleZh": "是的，我很累。还有喉咙疼。",
    "note": ""
  },
  {
    "id": "fr-classroom-l08-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Je ne sais pas.",
    "level": "Pre-A1",
    "en": "I don't know.",
    "zh": "我不知道。",
    "pos": "expression",
    "ipa": "ʒə nə sɛ pa",
    "sentence": "Anna : ___",
    "clozeAnswer": "Je ne sais pas.",
    "exampleEn": "I don't know.",
    "exampleZh": "我不知道。",
    "note": ""
  },
  {
    "id": "fr-classroom-l08-06",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Va chez le médecin !",
    "level": "Pre-A1",
    "en": "Go see a doctor!",
    "zh": "去看医生吧！",
    "pos": "expression",
    "ipa": "va ʃe lə med.sɛ̃",
    "sentence": "Anna : ___",
    "clozeAnswer": "Va chez le médecin !",
    "exampleEn": "Go see a doctor!",
    "exampleZh": "去看医生吧！",
    "note": ""
  },
  {
    "id": "fr-classroom-l09-01",
    "language": "fr",
    "source": "课堂词汇",
    "term": "un ticket",
    "level": "Pre-A1",
    "en": "a ticket (local transport)",
    "zh": "一张车票（地铁/公交）",
    "pos": "noun",
    "ipa": "œ̃ ti.kɛ",
    "sentence": "Bonjour ! Je voudrais ___ pour le métro, s'il vous plaît.",
    "clozeAnswer": "un ticket",
    "exampleEn": "Hello! I'd like a metro ticket, please.",
    "exampleZh": "您好！我想买一张地铁票，谢谢。",
    "note": ""
  },
  {
    "id": "fr-classroom-l09-02",
    "language": "fr",
    "source": "课堂词汇",
    "term": "le métro",
    "level": "Pre-A1",
    "en": "the metro",
    "zh": "地铁",
    "pos": "noun",
    "ipa": "lə me.tʁo",
    "sentence": "Bonjour ! Je voudrais un ticket pour ___, s'il vous plaît.",
    "clozeAnswer": "le métro",
    "exampleEn": "Hello! I'd like a metro ticket, please.",
    "exampleZh": "您好！我想买一张地铁票，谢谢。",
    "note": ""
  },
  {
    "id": "fr-classroom-l09-03",
    "language": "fr",
    "source": "课堂词汇",
    "term": "le bus",
    "level": "Pre-A1",
    "en": "the bus",
    "zh": "公交车",
    "pos": "noun",
    "ipa": "lə bys",
    "sentence": "Oui. C'est aussi pour ___ ?",
    "clozeAnswer": "le bus",
    "exampleEn": "Yes. Is it also valid for the bus?",
    "exampleZh": "是的。这张也能坐公交车吗？",
    "note": ""
  },
  {
    "id": "fr-classroom-l09-04",
    "language": "fr",
    "source": "课堂词汇",
    "term": "C'est combien ?",
    "level": "Pre-A1",
    "en": "How much is it?",
    "zh": "多少钱？",
    "pos": "expression",
    "ipa": "sɛ kɔ̃.bjɛ̃",
    "sentence": "Anna : ___",
    "clozeAnswer": "C'est combien ?",
    "exampleEn": "How much is it?",
    "exampleZh": "多少钱？",
    "note": ""
  },
  {
    "id": "fr-classroom-l09-05",
    "language": "fr",
    "source": "课堂词汇",
    "term": "euro",
    "level": "Pre-A1",
    "en": "euro",
    "zh": "欧元",
    "pos": "noun",
    "ipa": "ø.ʁo",
    "sentence": "Deux ___s.",
    "clozeAnswer": "euro",
    "exampleEn": "Two euros.",
    "exampleZh": "两欧元。",
    "note": ""
  },
  {
    "id": "fr-classroom-l09-06",
    "language": "fr",
    "source": "课堂词汇",
    "term": "Où est la station de métro ?",
    "level": "Pre-A1",
    "en": "Where is the metro station?",
    "zh": "地铁站在哪里？",
    "pos": "expression",
    "ipa": "u ɛ la sta.sjɔ̃ də me.tʁo",
    "sentence": "Pardon, ___",
    "clozeAnswer": "Où est la station de métro ?",
    "exampleEn": "Excuse me, where is the metro station?",
    "exampleZh": "不好意思，地铁站在哪里？",
    "note": "Où est… ?"
  }
]);
function renderFrenchLesson(lesson, progress, completed, audioButton, dialogueControl, translatedLines, inlineTranslation, exercises) {
  const locale = window.MokaLocale?.get() === "en" ? "en" : "zh";
  const t = (zh, en) => locale === "en" ? en : zh;
  const level = lesson.level || "Pre-A1";
  const levelLabel = t(level, ({ "A1 入门": "A1 beginner", "综合复习": "Course review" })[level] || level);
  const phoneticsHeading = lesson.sound || "/ɔ̃/";
  const tr = item => escapeHtml(item.fr || item[locale]);
  const paragraph = item => `<p>${tr(item)}</p>`;
  const panel = (title, body, extra = "") => `<section class="card fr-panel ${extra}"><h2>${title}</h2>${body}</section>`;
  const rows = items => `<ul class="lesson-lines">${items.map(item => `<li class="lesson-line${item.speaker === "Anna" ? " reply" : ""}">
    <div>${item.speaker ? `<small class="lesson-speaker">${item.speaker}</small>` : ""}
    <p lang="fr">${escapeHtml(item.fr)}</p>
    ${inlineTranslation(item)}</div>
    ${audioButton(item.say || item.fr)}</li>`).join("")}</ul>`;
  const diary=lesson.id==="10"; const words = lesson.id!=="01" ? lesson.vocabulary : lesson.vocabulary.map((word,i) => ({...word, say: [,, "Je m'appelle Bernard.", "Je suis Anna."][i]}));
  const back = `<button class="classroom-back" data-classroom-catalog>‹ ${t("返回课程","Lessons")}</button>`;
  if (completed) {
    const linked = words.filter(w => state.history[w.cardId]).length;
    return `<section class="card hero classroom-hero"><h1 tabindex="-1">Bravo !</h1>
      <p>${t("第" + lesson.id + "课已完成","Lesson " + lesson.id + " complete")}${diary ? t(" · 第一季复习完成"," · Season review complete") : " · "+linked+" / "+words.length+" "+t("已加入复习","in review")}</p></section>
      ${panel(diary?t("核心表达复习","Key word review"):t("核心表达","Key words"),rows(words))}${back}`;
  }
  const dialogue = lesson.readings.map(scene => {
    const {icon} = dialogueControl(scene.id);
    const label = diary ? (icon==="⏸"?t("暂停日记","Pause diary"):t("播放日记","Play diary")) : icon === "⏸" ? t("暂停对话","Pause dialogue") : t("播放完整对话","Play full dialogue");
    return `<section class="card">
      <div class="lesson-reading-header">
        <div>
          <h2 lang="fr">${escapeHtml(scene.title)}</h2>
          ${inlineTranslation(scene)}
        </div>
        <button type="button" class="lesson-play dialogue-play" data-classroom-dialogue="${scene.id}" aria-label="${label} · ${escapeHtml(scene.title)}"><span aria-hidden="true">${icon}</span></button>
      </div>
      ${diary ? scene.lines.map((x,i)=>`<div class="diary-entry"><div><${i?"p":"h3"} lang="fr">${escapeHtml(x.fr)}</${i?"p":"h3"}>${inlineTranslation(x)}</div>${audioButton(x.fr)}</div>`).join("") : rows(scene.lines)}
    </section>`;
  }).join("");
  return `<article class="classroom-lesson">${back}
    <section class="card hero classroom-hero"><h1 tabindex="-1">Lesson ${lesson.id} — ${escapeHtml(lesson.title)}</h1>
    <p class="lesson-meta">Français de zéro · ${escapeHtml(levelLabel)} · ${lesson.minutes} min</p>
    <h2>${t("学习目标","Learning objective")}</h2>${translatedLines(lesson.objective)}
    </section>
    <div role="group" aria-label="${diary?t("日记","Diary"):t("对话","Dialogue")}">
      <div class="card">${translatedLines(lesson.scene)}</div>
      ${dialogue}
    </div>
    ${panel(diary?t("核心表达复习","Key word review"):t("核心表达","Key words"),rows(words))}
    ${classroomNumbers.panel(lesson,t)}
    ${diary ? `<details class="card"><summary>${t("Reading help · 阅读辅助","Reading help")}</summary>${rows(lesson.helpRows.map(x=>({...x,say:x.fr.split(" (")[0]})))}</details>` : ""}
    ${panel(t("微语法","Mini grammar"),lesson.examples ? `<h3>${escapeHtml(lesson.grammarTitle[locale])}</h3>${rows(lesson.examples)}<details class="unit-hint"><summary>${t("语法说明","Grammar notes")}</summary>${translatedLines(lesson.grammar)}</details>` : `<h3>${t("正式与非正式","Formal &amp; informal")}</h3>
      <table><thead><tr><th>${t("礼貌","Formal")}</th><th>${t("非正式","Informal")}</th></tr></thead>
      <tbody><tr><td>Bonjour !</td><td>Salut !</td></tr><tr><td>vous</td><td>tu</td></tr></tbody></table>
      <details class="unit-hint"><summary>${t("语法说明","Grammar notes")}</summary>${translatedLines(lesson.grammar)}</details>`, "fr-grammar")}
    ${panel(t("随堂练习","Quick practice"),exercises(lesson.exercises, frenchCourse, progress))}
    ${panel(t("开口说","Say it out loud"),`${translatedLines(lesson.speaking[0])}<details class="unit-hint"><summary>${t("示范","Example")}</summary>
      ${rows(lesson.demo.map(fr => ({fr})))}${lesson.speaking[1]?paragraph(lesson.speaking[1]):""}</details>`, "fr-speaking")}
    <details class="card fr-phonetics">
      <summary><h2>${t("发音小课堂","Mini phonetics")}</h2></summary>
      <h3>${escapeHtml(t(phoneticsHeading, phoneticsHeading.split(" · ")[0]))}</h3>${translatedLines(lesson.phonetics)}${rows((lesson.samples||["bonjour"]).map(fr=>({fr})))}
    </details>
    <button class="primary wide" data-classroom-complete>${t("完成本课","Complete lesson")}</button>
    <p class="lesson-save-status" role="status" hidden></p></article>`;
}
