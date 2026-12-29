const STATE_LORE = {
  title: "Федеральное Управление Ларвинии",
  policy:
    "Государственный консерватизм, легализм и централизованное управление. Управление опирается на довоенную конституцию, свод законов и административные регламенты, рассматривая себя как законного правопреемника довоенной Ларвинии. Главная цель — сохранение государственных институтов, восстановление правопорядка и постепенное возвращение утраченных территорий под единое гражданское управление.",
  leader: {
    name: "Андрей Валентайн",
    rank: "Председатель Государственного совета (исполняющий обязанности Президента Ларвинии)",
    note:
      "Формально наделён высшей исполнительной властью по чрезвычайному протоколу о преемственности, однако на практике опирается на Государственный совет и вынужден удерживать баланс между ведомствами."
  },
  history: [
    "За несколько лет до Великой войны руководство Ларвинии пришло к выводу, что ни обычные убежища, ни армейские командные пункты не способны решить главную задачу в случае глобальной катастрофы — сохранить само государство как работающий механизм. В рамках закрытой программы преемственности власти был построен автономный правительственный комплекс. Он проектировался как запасная столица в миниатюре, с залами заседаний, узлами правительственной связи, архивными хранилищами, жилыми секторами и собственной системой жизнеобеспечения.",
    "План эвакуации сработал лишь частично. До герметизации шлюзов до бункера успела добраться малая часть довоенного кабинета, отдельные представители Президентской администрации, главы и заместители ключевых ведомств, военные советники, чиновники, архивисты и технический персонал. В первые же сутки после ударов внешние ретрансляторы замолчали, а связь со столицей, военными округами и дипломатическими миссиями Ларвинии оборвалась навсегда.",
    "Государственный совет взял на себя высшее руководство. Министерство обороны сформировало внутреннюю службу охраны и отвечает за защитный периметр и арсенал. Министерство внутренних дел следит за дисциплиной и учётом граждан. Министерство экономики ведёт строгий расчёт каждого пайка, медикамента и запасной детали. Министерство науки поддерживает работу систем фильтрации, генераторов и уцелевших довоенных Протектронов с Мистерами Помощниками. Национальный архив хранит главный актив комплекса — довоенные законы, государственные реестры, дипломатические бумаги и схемы старой инфраструктуры."
  ],
  vectors: [
    {
      title: "«Возрождение Ларвинии»",
      desc: "Сторонники из старого аппарата стремятся шаг за шагом восстановить прежнюю страну и вернуть гражданскую администрацию на поверхность."
    },
    {
      title: "«Чрезвычайное правительство»",
      desc: "Силовой блок при Министерстве обороны считает, что в пустоши выживет лишь жёсткая военно-административная вертикаль."
    },
    {
      title: "«Новая конституция»",
      desc: "Реформаторы и молодёжь, выросшая уже после войны, выступают за пересмотр устаревших норм и построение новой республики в диалоге с уцелевшими поселениями."
    },
    {
      title: "«Директорат»",
      desc: "Технократы из экономических и научных отделов тяготеют к модели закрытого управленческого совета, действующего строго через расчёт, ведомства и технологии."
    }
  ]
};

const POPULATION_DATA = [
  { label: "Гражданское население и семьи сотрудников", count: 85 },
  { label: "Военная охрана и служба безопасности", count: 65 },
  { label: "Учёные, инженеры и технический персонал", count: 55 },
  { label: "Рабочие, обслуживающий персонал и снабжение", count: 45 },
  { label: "Министерства и чиновники", count: 35 },
  { label: "Медики", count: 20 },
  { label: "Государственный совет и администрация", count: 15 }
];

const BUNKER_SYSTEMS = [
  {
    name: "ЭНЕРГОУЗЕЛ КОМПЛЕКСА",
    state: "ШТАТНО (78%)",
    note: "Требуется бережный расход ресурса охлаждения; замена довоенных узлов невозможна без вылазок."
  },
  {
    name: "СИСТЕМА ФИЛЬТРАЦИИ И ВОДЫ",
    state: "СТАБИЛЬНО",
    note: "Обслуживается техниками Министерства науки и ремонтными Мистерами Помощниками."
  },
  {
    name: "ПАРК АВТОМАТИКИ",
    state: "ОГРАНИЧЕН",
    note: "В строю уцелевшие довоенные Протектроны охраны и бытовые Мистеры Помощники."
  },
  {
    name: "ЗАПАСЫ МЕДИКАМЕНТОВ И ДЕТАЛЕЙ++",
    state: "СТРОГИЙ УЧЁТ",
    note: "Стимуляторы, Антирадин и довоенные узлы выдаются исключительно по ордерам Минэкономики."
  },
  {
    name: "ПРАВИТЕЛЬСТВЕННАЯ РАДИОСВЯЗЬ",
    state: "НЕТ ОТВЕТА",
    note: "Внешние ретрансляторы и довоенные посольства Ларвинии молчат со времён Великой войны."
  }
];

const MINISTRIES = [
  {
    code: "ВЕД-01",
    name: "Государственный совет и Администрация",
    desc: "Высший коллегиальный орган комплекса. Принимает распоряжения, распределяет полномочия и удерживает равновесие между внутренними политическими блоками.",
    meta: "Штат: 15 чел. • Председатель: А. Валентайн"
  },
  {
    code: "ВЕД-02",
    name: "Министерство обороны",
    desc: "Формирует внутреннюю службу охраны, отвечает за герметичный периметр, состояние арсенала, боевую подготовку и планы будущих вылазок на поверхность.",
    meta: "Опора: 65 бойцов охраны и СБ"
  },
  {
    code: "ВЕД-03",
    name: "Министерство внутренних дел",
    desc: "Следит за соблюдением режима, внутренним порядком, учётом 320 жителей бункера и исполнением довоенных административных регламентов.",
    meta: "Контур: дисциплина, реестры и безопасность"
  },
  {
    code: "ВЕД-04",
    name: "Министерство экономики",
    desc: "Ведёт поштучный учёт пайков, медикаментов, инструментов и деталей. Планирует нормирование и распределение ресурсов между секторами.",
    meta: "Контур: склады, пайки, ремонтные фонды"
  },
  {
    code: "ВЕД-05",
    name: "Министерство науки",
    desc: "Поддерживает генераторы, очистку воздуха и воды, диагностирует электронику и обслуживает довоенных Протектронов с Мистерами Помощниками.",
    meta: "Штат: 55 учёных, инженеров и техников"
  },
  {
    code: "ВЕД-06",
    name: "Национальный архив",
    desc: "Хранит довоенную конституцию, свод законов, дипломатические бумаги, перечни убежищ и технические схемы инфраструктуры Ларвинии.",
    meta: "Статус: главный стратегический актив ФУЛ"
  }
];

const FACTIONS = [
  {
    numeral: "I",
    code: "АРХИВ-ФУЛ-01",
    name: "Союз национального возрождения",
    subtitle: "Старый государственный аппарат",
    ideology: "государственный консерватизм, легализм, традиционализм.",
    supporters: "довоенные чиновники, юристы, архивисты, представители старой администрации.",
    history: [
      "Союз национального возрождения возник практически сразу после Великой войны. Его основателями стали чиновники, которые выступали за сохранение довоенной системы управления и считали, что уничтожение столицы не означает прекращения существования Ларвинии.",
      "На протяжении десятилетий Союз сохранял влияние в государственных учреждениях, выступая за соблюдение старой конституции, сохранение министерств и восстановление прежнего государственного порядка.",
      "Его представители считают себя хранителями настоящей Ларвинии и не признают необходимости создавать новое государство на руинах старого."
    ],
    goals: [
      "Восстановление довоенной республики.",
      "Сохранение старой конституции.",
      "Возвращение прежней государственной символики.",
      "Восстановление министерств и государственных учреждений.",
      "Возвращение утраченных территорий под гражданское управление.",
      "Сохранение президентской системы власти."
    ],
    slogan: "«Ларвиния жива, пока живёт её государство»."
  },
  {
    numeral: "II",
    code: "АРХИВ-ФУЛ-02",
    name: "Комитет государственного порядка",
    subtitle: "Военно-политическая фракция",
    ideology: "авторитарный централизм, милитаризм, государственный консерватизм.",
    supporters: "военные, служба внутренней безопасности, сторонники сильной исполнительной власти.",
    history: [
      "Комитет государственного порядка сформировался вокруг представителей Министерства обороны и службы безопасности. Первоначально это было неформальное объединение военных руководителей, занимавшихся вопросами защиты комплекса.",
      "Однако с течением времени их влияние вышло далеко за пределы военной сферы.",
      "Комитет начал выступать против чрезмерной бюрократии и слабости гражданской администрации. Его представители считали, что довоенная система управления оказалась неспособна обеспечить безопасность страны, а нынешнее положение требует постоянного чрезвычайного режима.",
      "Постепенно Комитет превратился в самостоятельную политическую силу, стремящуюся сосредоточить государственную власть в руках единого руководства."
    ],
    goals: [
      "Усиление полномочий Председателя Государственного совета.",
      "Централизация государственного управления.",
      "Расширение влияния Министерства обороны.",
      "Усиление внутренней безопасности.",
      "Ограничение самостоятельности отдельных ведомств.",
      "Введение постоянного чрезвычайного положения.",
      "Создание единой военно-административной системы."
    ],
    slogan: "«Порядок — основа существования государства»."
  },
  {
    numeral: "III",
    code: "АРХИВ-ФУЛ-03",
    name: "Лига новой республики",
    subtitle: "Гражданские реформаторы",
    ideology: "республиканизм, конституционализм, гражданское самоуправление.",
    supporters: "молодые чиновники, юристы, учёные, гражданские специалисты и новое поколение жителей комплекса.",
    history: [
      "Лига новой республики появилась спустя несколько десятилетий после Великой войны. Её основателями стали представители поколения, выросшего уже в условиях подземной изоляции.",
      "Они никогда не видели довоенную Ларвинию и постепенно начали сомневаться в необходимости бесконечного сохранения старой государственной системы.",
      "Лига выступает против исключительного права старой администрации определять будущее страны. Её участники считают, что государство должно учитывать интересы не только жителей бункера, но и всех уцелевших граждан Ларвинии.",
      "Со временем движение стало объединять сторонников конституционных реформ, гражданского представительства и создания новых государственных институтов."
    ],
    goals: [
      "Разработка новой конституции.",
      "Создание представительного парламента.",
      "Расширение гражданских прав.",
      "Ограничение полномочий старой политической элиты.",
      "Признание самостоятельности поселений.",
      "Создание выборных органов управления.",
      "Формирование обновлённой республиканской системы."
    ],
    slogan: "«Новое государство должно принадлежать живым, а не прошлому»."
  },
  {
    numeral: "IV",
    code: "АРХИВ-ФУЛ-04",
    name: "Центральный директорат",
    subtitle: "Технократическая фракция",
    ideology: "технократия, прагматизм, административный рационализм.",
    supporters: "инженеры, экономисты, учёные, аналитики, технические руководители.",
    history: [
      "Центральный директорат возник из объединения руководителей технических и экономических подразделений Федерального Управления.",
      "Именно эти специалисты десятилетиями отвечали за поддержание жизнедеятельности комплекса, распределение ресурсов, ремонт оборудования и сохранение довоенной инфраструктуры.",
      "Постепенно они пришли к выводу, что традиционная политическая система слишком неэффективна для условий послевоенного мира.",
      "Директорат считает, что государством должны руководить профессионалы, обладающие необходимыми знаниями и компетенциями. Вместо привычной президентской вертикали он предлагает создать коллегиальный орган управления, состоящий из руководителей важнейших ведомств."
    ],
    goals: [
      "Формирование коллегиального правительства.",
      "Передача полномочий профильным специалистам.",
      "Реформирование государственного аппарата.",
      "Централизованное планирование экономики.",
      "Развитие научных и технических подразделений.",
      "Восстановление производственных мощностей.",
      "Модернизация государственной инфраструктуры."
    ],
    slogan: "«Результат важнее убеждений»."
  },
  {
    numeral: "V",
    code: "АРХИВ-ФУЛ-05",
    name: "Лига государственного обновления",
    subtitle: "Умеренное политическое течение",
    ideology: "умеренный реформизм, государственный прагматизм, социальный консерватизм.",
    supporters: "чиновники среднего звена, преподаватели, представители гражданской администрации, часть военных и технических специалистов.",
    history: [
      "Лига государственного обновления появилась как попытка объединить сторонников постепенных преобразований, не желающих ни полностью восстанавливать довоенную систему, ни разрушать её.",
      "Её представители считают, что Федеральное Управление слишком долго существует в условиях внутренней политической неподвижности. При этом они опасаются радикальных реформ, которые могут привести к расколу правительства и потере управляемости.",
      "В отличие от Лиги новой республики, сторонники обновления не требуют создания совершенно новой конституции. Они предлагают постепенно изменять существующее законодательство, адаптируя его к новым условиям."
    ],
    goals: [
      "Постепенное обновление законодательства.",
      "Сохранение основных государственных институтов.",
      "Реформирование министерств без их ликвидации.",
      "Расширение участия граждан в управлении.",
      "Развитие сотрудничества с независимыми поселениями.",
      "Создание новых государственных программ.",
      "Сохранение баланса между гражданскими и военными ведомствами."
    ],
    slogan: "«Сохранить государство, изменив его изнутри»."
  },
  {
    numeral: "VI",
    code: "АРХИВ-ФУЛ-06",
    name: "Движение национальной консолидации",
    subtitle: "Государственные централисты",
    ideology: "национальное единство, государственный централизм, интеграционизм.",
    supporters: "часть чиновников, дипломаты, представители администрации, сторонники расширения государственного влияния.",
    history: [
      "Движение национальной консолидации возникло среди тех, кто считал, что главная проблема Федерального Управления заключается не столько в устройстве правительства, сколько в его изолированности от внешнего мира.",
      "Его участники выступают за постепенное объединение разрозненных поселений и сообществ под общей государственной системой.",
      "Они не считают обязательным полностью возвращаться к довоенной модели или создавать совершенно новую республику. Для них важнее сформировать единое политическое пространство, в котором разные территории смогут существовать под общими законами и государственными институтами."
    ],
    goals: [
      "Объединение независимых поселений.",
      "Формирование единой государственной системы.",
      "Создание общей гражданской администрации.",
      "Развитие дипломатических отношений.",
      "Формирование общегосударственного законодательства.",
      "Постепенная интеграция независимых территорий.",
      "Восстановление единства Ларвинии."
    ],
    slogan: "«Разделённая страна не может иметь общего будущего»."
  }
];

const CLASSIFIED_FILES = [
  {
    tag: "АРХИВНЫЙ ЖУРНАЛ // ДЕНЬ 03 ПОСЛЕ ГЕРМЕТИЗАЦИИ",
    title: "Протокол потери внешней связи",
    paragraphs: [
      "Узел дальней связи зафиксировал полное прекращение несущих частот столицы и региональных округов. Контрольные вызовы в довоенные посольства Ларвинии в Сциуле и Ньюсейте остались без ответа.",
      "Решением оставшегося состава кабинета комплекс переведён в режим автономного сохранения государственности. Внешние шлюзы заблокированы до стабилизации радиационного фона."
    ]
  },
  {
    tag: "ЗАКРЫТАЯ СВОДКА МИНЭКОНОМИКИ // ОПИСЬ РЕЗЕРВА",
    title: "Состояние довоенных фондов",
    paragraphs: [
      "Запас довоенных деталей высокой точности (категория ++) не восполняется внутри бункера. Ремонт генераторов и автоматики ведётся за счёт снятия узлов со списанных машин.",
      "Рекомендация Госсовету: в ближайшие циклы подготовить разведывательно-снабженческую группу под прикрытием службы безопасности для оценки обстановки на поверхности."
    ]
  },
  {
    tag: "АНАЛИТИЧЕСКАЯ ЗАПИСКА // СЕКТОР УЧЁТА",
    title: "Политическое равновесие при А. Валентайне",
    paragraphs: [
      "Председатель Государственного совета Андрей Валентайн удерживает работоспособность аппарата за счёт компромиссов между старым чиновничеством, силовым блоком и технократами.",
      "Любой резкий шаг — от объявления чрезвычайного режима до созыва нового учредительного собрания — грозит нарушить хрупкий баланс среди 320 обитателей комплекса."
    ]
  }
];

const HACK_WORDS = [
  "БУНКЕР", "БАРЬЕР", "СЕКТОР", "КОНТУР",
  "КОНВОЙ", "СОВЕТЫ", "СЕКРЕТ", "РЕЗЕРВ",
  "РЕЖИМЫ", "ОТЧЕТЫ", "ЗАКОНЫ", "ЗАПАСЫ"
];

const THEMES = [
  { id: "green", label: "[ЭКРАН: ЗЕЛЁНЫЙ]" },
  { id: "amber", label: "[ЭКРАН: ЯНТАРЬ]" },
  { id: "white", label: "[ЭКРАН: АРХИВ]" }
];

const state = {
  activeTab: "lore",
  activeFaction: 0,
  themeIndex: 0,
  soundEnabled: true,
  audioCtx: null,
  isStamped: false,
  classifiedUnlocked: sessionStorage.getItem("ful_classified_ok") === "1",
  hack: {
    target: "",
    attempts: 4,
    locked: false,
    usedTokens: new Set(),
    logs: []
  }
};

const gateScreen = document.getElementById("gate-screen");
const paperSheet = document.getElementById("paper-sheet");
const nameInput = document.getElementById("agent-name");
const liveSignature = document.getElementById("live-signature");
const stampDropzone = document.getElementById("stamp-dropzone");
const draggableStamp = document.getElementById("draggable-stamp");
const stampDock = document.getElementById("stamp-dock");
const gateStatus = document.getElementById("gate-status");
const bootOverlay = document.getElementById("boot-overlay");
const bootLog = document.getElementById("boot-log");
const terminalScreen = document.getElementById("terminal-screen");
const userBadge = document.getElementById("user-badge");
const themeToggle = document.getElementById("theme-toggle");
const soundToggle = document.getElementById("sound-toggle");
const resetGateBtn = document.getElementById("reset-gate");
const factionNav = document.getElementById("faction-nav");
const dossierContent = document.getElementById("dossier-content");
const termClock = document.getElementById("term-clock");

function getAudioContext() {
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) state.audioCtx = new AudioCtx();
  }
  if (state.audioCtx && state.audioCtx.state === "suspended") {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

function playStampSound() {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(34, now + 0.14);
  gain.gain.setValueAtTime(0.5, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);

  const bufferSize = Math.floor(ctx.sampleRate * 0.09);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 620;
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.35, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
}

function playWoodReturnSound() {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.06);
  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.075);
}

function playKeyBlip(freq = 740) {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.034);
}

function returnStampToDock() {
  draggableStamp.classList.remove("is-dragging", "is-slamming");
  draggableStamp.style.position = "";
  draggableStamp.style.left = "";
  draggableStamp.style.top = "";
  draggableStamp.style.margin = "";
  stampDock.prepend(draggableStamp);
}

function isOverDropzone(x, y) {
  const rect = stampDropzone.getBoundingClientRect();
  return x >= rect.left - 18 && x <= rect.right + 18 && y >= rect.top - 18 && y <= rect.bottom + 18;
}

function executeStampSequence(agentName) {
  state.isStamped = true;
  nameInput.disabled = true;

  const rect = stampDropzone.getBoundingClientRect();
  draggableStamp.classList.remove("is-dragging");
  draggableStamp.classList.add("is-slamming");
  draggableStamp.style.left = `${rect.left + rect.width / 2 - draggableStamp.offsetWidth / 2}px`;
  draggableStamp.style.top = `${rect.top + rect.height / 2 - draggableStamp.offsetHeight / 2}px`;

  setTimeout(() => {
    playStampSound();
    stampDropzone.classList.remove("is-over");
    stampDropzone.classList.add("is-stamped");
    paperSheet.classList.remove("sheet-shake");
    void paperSheet.offsetWidth;
    paperSheet.classList.add("sheet-shake");

    gateStatus.textContent = "ОТТИСК ПРИНЯТ. ЗАПУСК ТЕРМИНАЛА LARVINIA-OS...";
    gateStatus.className = "gate-status is-ok";
    sessionStorage.setItem("ful_agent_name", agentName);
  }, 90);

  setTimeout(() => {
    returnStampToDock();
  }, 460);

  setTimeout(() => {
    runBootSequence(agentName);
  }, 950);
}

let dragState = null;

draggableStamp.addEventListener("pointerdown", (event) => {
  if (state.isStamped) return;
  event.preventDefault();
  getAudioContext();

  const rect = draggableStamp.getBoundingClientRect();
  dragState = {
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top
  };

  document.body.appendChild(draggableStamp);
  draggableStamp.style.position = "fixed";
  draggableStamp.style.left = `${rect.left}px`;
  draggableStamp.style.top = `${rect.top}px`;
  draggableStamp.classList.add("is-dragging");
  draggableStamp.setPointerCapture(event.pointerId);
});

draggableStamp.addEventListener("pointermove", (event) => {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const x = event.clientX - dragState.offsetX;
  const y = event.clientY - dragState.offsetY;
  draggableStamp.style.left = `${x}px`;
  draggableStamp.style.top = `${y}px`;

  const centerX = x + draggableStamp.offsetWidth / 2;
  const centerY = y + draggableStamp.offsetHeight / 2;
  stampDropzone.classList.toggle("is-over", isOverDropzone(centerX, centerY));
});

function finishDrag(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const rect = draggableStamp.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const droppedInside = isOverDropzone(centerX, centerY);

  stampDropzone.classList.remove("is-over");
  dragState = null;

  if (!droppedInside) {
    playWoodReturnSound();
    returnStampToDock();
    return;
  }

  const cleanName = nameInput.value.trim();
  if (!cleanName) {
    playWoodReturnSound();
    returnStampToDock();
    nameInput.classList.remove("input-error");
    void nameInput.offsetWidth;
    nameInput.classList.add("input-error");
    gateStatus.textContent = "ОТКАЗ: сначала впишите ФИО в документ, затем ставьте печать.";
    gateStatus.className = "gate-status is-error";
    nameInput.focus();
    return;
  }

  executeStampSequence(cleanName);
}

draggableStamp.addEventListener("pointerup", finishDrag);
draggableStamp.addEventListener("pointercancel", finishDrag);

draggableStamp.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    const cleanName = nameInput.value.trim();
    if (!cleanName) {
      gateStatus.textContent = "ОТКАЗ: сначала впишите ФИО в документ.";
      gateStatus.className = "gate-status is-error";
      nameInput.focus();
      return;
    }
    const rect = draggableStamp.getBoundingClientRect();
    document.body.appendChild(draggableStamp);
    draggableStamp.style.position = "fixed";
    draggableStamp.style.left = `${rect.left}px`;
    draggableStamp.style.top = `${rect.top}px`;
    executeStampSequence(cleanName);
  }
});

nameInput.addEventListener("input", () => {
  const val = nameInput.value.trim();
  liveSignature.textContent = val || "—";
  if (val) {
    nameInput.classList.remove("input-error");
    gateStatus.textContent = "Бланк заполнен. Перетащите печать со стола на поле «М.П.».";
    gateStatus.className = "gate-status";
  }
});

function runBootSequence(agentName) {
  bootOverlay.classList.remove("hidden");
  bootLog.textContent = "";

  const lines = [
    "LARVINIA-OS v4.2 // ИНИЦИАЛИЗАЦИЯ ЯДРА...",
    "ПРОВЕРКА ПРОТОКОЛА ПРЕЕМСТВЕННОСТИ ГРК-01 [OK]",
    `ЗАЯВИТЕЛЬ: ${agentName.toUpperCase()} // КАТЕГОРИЯ «А» [ПОДТВЕРЖДЕНО]`,
    "ПОДКЛЮЧЕНИЕ К НАЦИОНАЛЬНОМУ АРХИВУ ФУЛ...",
    "СИГНАЛ ВНЕШНИХ РЕТРАНСЛЯТОРОВ: ОТСУТСТВУЕТ",
    "ЗАГРУЗКА РЕЕСТРОВ ГОССОВЕТА... ГОТОВО."
  ];

  let idx = 0;
  const timer = setInterval(() => {
    bootLog.textContent += (idx > 0 ? "\n" : "") + lines[idx];
    playKeyBlip(520 + idx * 45);
    idx += 1;

    if (idx >= lines.length) {
      clearInterval(timer);
      setTimeout(() => {
        bootOverlay.classList.add("hidden");
        openTerminal(agentName);
      }, 360);
    }
  }, 190);
}

function renderLoreTab() {
  const el = document.getElementById("tab-lore");
  const historyHtml = STATE_LORE.history.map((p) => `<p>${p}</p>`).join("");
  const vectorsHtml = STATE_LORE.vectors
    .map(
      (v) => `
      <div class="vector-card">
        <div class="vector-title">&gt; ${v.title}</div>
        <div class="vector-desc">${v.desc}</div>
      </div>`
    )
    .join("");

  el.innerHTML = `
    <div class="dossier-head">
      <div class="dossier-code">ГОСУДАРСТВЕННЫЙ РЕЕСТР // КАРТОЧКА ОРГАНИЗАЦИИ</div>
      <h2 class="dossier-title">${STATE_LORE.title}</h2>
      <span class="dossier-role">ПРАВИТЕЛЬСТВЕННЫЙ КОМПЛЕКС ГРК-01</span>
    </div>

    <div class="lore-hero">
      <div class="info-box">
        <div class="info-box-label">ПОЛИТИЧЕСКИЙ КУРС</div>
        <div class="info-box-value">${STATE_LORE.policy}</div>
      </div>

      <aside class="leader-card">
        <img
          src="assets/emblem.png"
          alt="Герб Ларвинии"
          class="leader-card-emblem"
          onerror="this.style.display='none'"
        >
        <div class="info-box-label">ГЛАВА ГОСАППАРАТА</div>
        <div class="leader-name">${STATE_LORE.leader.name}</div>
        <div class="leader-rank">${STATE_LORE.leader.rank}</div>
        <div class="info-box-value">${STATE_LORE.leader.note}</div>
      </aside>
    </div>

    <section class="dossier-section">
      <h3 class="section-heading">&gt; ПРЕДЫСТОРИЯ КОМПЛЕКСА</h3>
      <div class="history-text">${historyHtml}</div>
    </section>

    <section class="dossier-section">
      <h3 class="section-heading">&gt; ЧЕТЫРЕ НАПРАВЛЕНИЯ РАЗВИТИЯ В КУЛУАРАХ</h3>
      <div class="vectors-grid">${vectorsHtml}</div>
    </section>
  `;
}

function renderFactionNav() {
  factionNav.innerHTML = "";
  FACTIONS.forEach((faction, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-item" + (index === state.activeFaction ? " active" : "");
    btn.innerHTML = `
      <span class="nav-item-top">
        <span>${faction.numeral}.</span>
        <span>${faction.name}</span>
      </span>
      <span class="nav-item-sub">${faction.subtitle}</span>
    `;
    btn.addEventListener("click", () => selectFaction(index));
    factionNav.appendChild(btn);
  });
}

function renderFactionDossier(index) {
  const faction = FACTIONS[index];
  const historyHtml = faction.history.map((p) => `<p>${p}</p>`).join("");
  const goalsHtml = faction.goals.map((g) => `<li>${g}</li>`).join("");

  dossierContent.innerHTML = `
    <article class="dossier-animate">
      <div class="dossier-head">
        <div class="dossier-code">${faction.code} // ЗАПИСЬ ${faction.numeral} ИЗ VI</div>
        <h2 class="dossier-title">${faction.numeral}. ${faction.name}</h2>
        <span class="dossier-role">${faction.subtitle}</span>
      </div>

      <div class="dossier-grid">
        <div class="info-box">
          <div class="info-box-label">ИДЕОЛОГИЯ</div>
          <div class="info-box-value">${faction.ideology}</div>
        </div>
        <div class="info-box">
          <div class="info-box-label">СТОРОННИКИ</div>
          <div class="info-box-value">${faction.supporters}</div>
        </div>
      </div>

      <section class="dossier-section">
        <h3 class="section-heading">&gt; ИСТОРИЯ ОБЪЕДИНЕНИЯ</h3>
        <div class="history-text">${historyHtml}</div>
      </section>

      <section class="dossier-section">
        <h3 class="section-heading">&gt; ПРОГРАММНЫЕ ЦЕЛИ</h3>
        <ul class="goals-list">${goalsHtml}</ul>
      </section>

      <div class="slogan-box">
        <div class="slogan-label">ОФИЦИАЛЬНЫЙ ЛОЗУНГ</div>
        <div class="slogan-text">${faction.slogan}</div>
      </div>
    </article>
  `;
}

function selectFaction(index) {
  state.activeFaction = index;
  playKeyBlip();
  renderFactionNav();
  renderFactionDossier(index);
}

function renderPopulationTab() {
  const el = document.getElementById("tab-population");
  const total = POPULATION_DATA.reduce((sum, item) => sum + item.count, 0);

  const barsHtml = POPULATION_DATA.map((item) => {
    const percent = Math.round((item.count / total) * 100);
    return `
      <div class="pop-row">
        <div class="pop-row-top">
          <span>${item.label}</span>
          <strong>${item.count} чел. (${percent}%)</strong>
        </div>
        <div class="pop-bar-track">
          <div class="pop-bar-fill" style="width: ${Math.max(percent * 3.1, 8)}%"></div>
        </div>
      </div>
    `;
  }).join("");

  const systemsHtml = BUNKER_SYSTEMS.map(
    (sys) => `
    <div class="status-item">
      <div class="status-item-top">
        <span>${sys.name}</span>
        <span>[${sys.state}]</span>
      </div>
      <div class="status-item-note">${sys.note}</div>
    </div>
  `
  ).join("");

  el.innerHTML = `
    <div class="dossier-head">
      <div class="dossier-code">УЧЁТ МВД И МИНЭКОНОМИКИ // СВОДКА НАСЕЛЕНИЯ</div>
      <h2 class="dossier-title">Численность комплекса: ${total} человек</h2>
      <span class="dossier-role">РЕЖИМ АВТОНОМНОГО ОБЕСПЕЧЕНИЯ</span>
    </div>

    <div class="pop-layout">
      <div class="info-box">
        <div class="info-box-label">РАСПРЕДЕЛЕНИЕ ПО КАТЕГОРИЯМ</div>
        ${barsHtml}
      </div>

      <div>
        <h3 class="section-heading">&gt; СОСТОЯНИЕ ПОДСИСТЕМ БУНКЕРА</h3>
        <div class="status-list">${systemsHtml}</div>
      </div>
    </div>
  `;
}

function renderMinistriesTab() {
  const el = document.getElementById("tab-ministries");
  const cardsHtml = MINISTRIES.map(
    (m) => `
    <article class="ministry-card">
      <div class="ministry-code">${m.code}</div>
      <h3 class="ministry-title">${m.name}</h3>
      <p class="ministry-desc">${m.desc}</p>
      <div class="ministry-meta">${m.meta}</div>
    </article>
  `
  ).join("");

  el.innerHTML = `
    <div class="dossier-head">
      <div class="dossier-code">АДМИНИСТРАТИВНАЯ СТРУКТУРА // ГОСУДАРСТВЕННЫЙ АППАРАТ</div>
      <h2 class="dossier-title">Сохранившиеся ведомства Ларвинии</h2>
      <span class="dossier-role">ДЕЙСТВУЮЩИЙ СОСТАВ</span>
    </div>
    <div class="ministries-grid">${cardsHtml}</div>
  `;
}

function initHackGame() {
  state.hack.target = HACK_WORDS[Math.floor(Math.random() * HACK_WORDS.length)];
  state.hack.attempts = 4;
  state.hack.locked = false;
  state.hack.usedTokens = new Set();
  state.hack.logs = [
    "> ОБНАРУЖЕН ШИФРОВАННЫЙ СЕКТОР НАЦИОНАЛЬНОГО АРХИВА.",
    "> ВЫБЕРИТЕ ВЕРНЫЙ ПАРОЛЬ (6 СИМВОЛОВ).",
    "> ПОДСКАЗКА: ПАРНЫЕ СКОБКИ В КОДЕ СНИМАЮТ ЛОЖНЫЕ ВАРИАНТЫ."
  ];
}

function countLikeness(a, b) {
  let matches = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) matches += 1;
  }
  return matches;
}

function renderClassifiedTab() {
  const el = document.getElementById("tab-classified");

  if (state.classifiedUnlocked) {
    const filesHtml = CLASSIFIED_FILES.map(
      (file) => `
      <article class="secret-file">
        <div class="secret-file-tag">${file.tag}</div>
        <h4>${file.title}</h4>
        ${file.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      </article>
    `
    ).join("");

    el.innerHTML = `
      <div class="dossier-head">
        <div class="dossier-code">СЕКТОР «ОМЕГА» // ДОСТУП РАЗБЛОКИРОВАН</div>
        <h2 class="dossier-title">Закрытые документы Национального архива</h2>
        <span class="dossier-role">ГРИФ: ОСОБОЙ ВАЖНОСТИ</span>
      </div>
      <div class="secret-files-grid">${filesHtml}</div>
    `;
    return;
  }

  if (!state.hack.target) initHackGame();

  const brackets = ["[..]", "<#>", "{==}", "(::)"];
  const lines = [];
  for (let i = 0; i < HACK_WORDS.length; i += 2) {
    const addr = "0xF" + (410 + i * 16).toString(16).toUpperCase();
    const w1 = HACK_WORDS[i];
    const w2 = HACK_WORDS[i + 1];
    const br = brackets[i / 2] || "";
    const w1Disabled = state.hack.usedTokens.has(w1) || state.hack.locked ? "disabled" : "";
    const w2Disabled = state.hack.usedTokens.has(w2) || state.hack.locked ? "disabled" : "";
    const brDisabled = state.hack.usedTokens.has(br) || state.hack.locked ? "disabled" : "";

    lines.push(`
      <div class="hack-line">
        <span class="hack-addr">${addr}</span>
        <span>$%</span>
        <button type="button" class="hack-token" data-word="${w1}" ${w1Disabled}>${w1}</button>
        <span>#@</span>
        ${br ? `<button type="button" class="hack-token" data-trick="${br}" ${brDisabled}>${br}</button>` : "<span>::</span>"}
        <span>!!</span>
        <button type="button" class="hack-token" data-word="${w2}" ${w2Disabled}>${w2}</button>
      </div>
    `);
  }

  const squares = "■ ".repeat(state.hack.attempts).trim() || "НЕТ";
  const logsHtml = state.hack.logs.map((line) => `<div>${line}</div>`).join("");

  el.innerHTML = `
    <div class="dossier-head">
      <div class="dossier-code">ЗАЩИТА НАЦИОНАЛЬНОГО АРХИВА // ТРЕБУЕТСЯ ПАРОЛЬ</div>
      <h2 class="dossier-title">Терминал спецдоступа «Омега»</h2>
      <span class="dossier-role">ПРОТОКОЛ ВЗЛОМА LARVINIA-OS</span>
    </div>

    <div class="hack-grid">
      <div class="hack-dump">${lines.join("")}</div>

      <div class="hack-log-box">
        <div class="hack-attempts">ПОПЫТОК ОСТАЛОСЬ (${state.hack.attempts}): ${squares}</div>
        <div class="hack-log">${logsHtml}</div>
        ${
          state.hack.locked
            ? `<button id="hack-reset-btn" type="button" class="term-btn">[СБРОСИТЬ БЛОКИРОВКУ]</button>`
            : ""
        }
      </div>
    </div>
  `;

  el.querySelectorAll("[data-word]").forEach((btn) => {
    btn.addEventListener("click", () => handleWordAttempt(btn.dataset.word));
  });

  el.querySelectorAll("[data-trick]").forEach((btn) => {
    btn.addEventListener("click", () => handleTrickClick(btn.dataset.trick));
  });

  const resetBtn = document.getElementById("hack-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      playKeyBlip(500);
      initHackGame();
      renderClassifiedTab();
    });
  }
}

function handleWordAttempt(word) {
  if (state.hack.locked) return;
  state.hack.usedTokens.add(word);

  if (word === state.hack.target) {
    playKeyBlip(980);
    state.classifiedUnlocked = true;
    sessionStorage.setItem("ful_classified_ok", "1");
    renderClassifiedTab();
    return;
  }

  playKeyBlip(320);
  state.hack.attempts -= 1;
  const likeness = countLikeness(word, state.hack.target);
  state.hack.logs.unshift(`> ${word} — ОТКАЗ. СОВПАДЕНИЙ ПО ПОЗИЦИИ: ${likeness}/6`);

  if (state.hack.attempts <= 0) {
    state.hack.locked = true;
    state.hack.logs.unshift("> ТЕРМИНАЛ ЗАБЛОКИРОВАН. ВЫПОЛНИТЕ СБРОС ЗАЩИТЫ.");
  }

  renderClassifiedTab();
}

function handleTrickClick(trick) {
  if (state.hack.locked) return;
  state.hack.usedTokens.add(trick);
  playKeyBlip(880);

  if (state.hack.attempts < 4 && Math.random() < 0.35) {
    state.hack.attempts = 4;
    state.hack.logs.unshift(`> ${trick} — ПОПЫТКИ ВОССТАНОВЛЕНЫ.`);
  } else {
    const duds = HACK_WORDS.filter((w) => w !== state.hack.target && !state.hack.usedTokens.has(w));
    if (duds.length > 0) {
      const removed = duds[Math.floor(Math.random() * duds.length)];
      state.hack.usedTokens.add(removed);
      state.hack.logs.unshift(`> ${trick} — УДАЛЁН ЛОЖНЫЙ ПАРОЛЬ [${removed}].`);
    } else {
      state.hack.logs.unshift(`> ${trick} — НЕТ ДАННЫХ.`);
    }
  }

  renderClassifiedTab();
}

function switchTab(tabId) {
  state.activeTab = tabId;
  playKeyBlip();

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabId}`);
  });
}

function openTerminal(agentName) {
  userBadge.textContent = `ДОПУСК: ${agentName.toUpperCase()}`;
  gateScreen.classList.add("hidden");
  terminalScreen.classList.remove("hidden");
  renderLoreTab();
  renderFactionNav();
  renderFactionDossier(state.activeFaction);
  renderPopulationTab();
  renderMinistriesTab();
  renderClassifiedTab();
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

themeToggle.addEventListener("click", () => {
  playKeyBlip();
  state.themeIndex = (state.themeIndex + 1) % THEMES.length;
  const current = THEMES[state.themeIndex];
  if (current.id === "green") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", current.id);
  }
  themeToggle.textContent = current.label;
});

soundToggle.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundToggle.textContent = state.soundEnabled ? "[ЗВУК: ВКЛ]" : "[ЗВУК: ВЫКЛ]";
  if (state.soundEnabled) playKeyBlip();
});

resetGateBtn.addEventListener("click", () => {
  playKeyBlip();
  sessionStorage.removeItem("ful_agent_name");
  state.isStamped = false;
  terminalScreen.classList.add("hidden");
  gateScreen.classList.remove("hidden");
  nameInput.disabled = false;
  nameInput.value = "";
  liveSignature.textContent = "—";
  stampDropzone.classList.remove("is-stamped", "is-over");
  returnStampToDock();
  gateStatus.textContent = "1. Впишите имя в бланк. 2. Перетащите печать со стола на поле «М.П.».";
  gateStatus.className = "gate-status";
  nameInput.focus();
});

document.addEventListener("keydown", (event) => {
  if (terminalScreen.classList.contains("hidden") || state.activeTab !== "factions") return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    selectFaction((state.activeFaction + 1) % FACTIONS.length);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    selectFaction((state.activeFaction - 1 + FACTIONS.length) % FACTIONS.length);
  }
});

function updateClock() {
  const now = new Date();
  termClock.textContent = now.toTimeString().slice(0, 8);
}
updateClock();
setInterval(updateClock, 1000);

const savedName = sessionStorage.getItem("ful_agent_name");
if (savedName) {
  openTerminal(savedName);
}