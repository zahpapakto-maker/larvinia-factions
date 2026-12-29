const STATE_LORE = {
  title: "Федеральное Управление Ларвинии",
  policy:
    "Государственный консерватизм, легализм и централизованное управление. Управление опирается на довоенную конституцию, свод законов и административные регламенты, рассматривая себя как законного правопреемника довоенной Ларвинии. Главная цель — сохранение государственных институтов, восстановление правопорядка и постепенное возвращение утраченных территорий под единое гражданское управление.",
  leader: {
    name: "Андрей Валентайн",
    rank: "Председатель Государственного совета (и.о. Президента Ларвинии)",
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

const BUNKER_FLOORS = [
  {
    id: "L1",
    label: "УРОВЕНЬ -1: ПЕРИМЕТР И ГОССОВЕТ",
    depth: "-24 МЕТРА • ПРОТИВОУДАРНЫЙ СВОД",
    rooms: [
      {
        id: "airlock",
        code: "1A",
        name: "ГЕРМОШЛЮЗ И КПП",
        short: "ШЛЮЗ-01",
        x: 34, y: 42, w: 162, h: 118,
        clearance: "РЕЖИМ «КРАСНЫЙ»",
        owner: "Министерство обороны",
        staff: "28 чел. + 2 Протектрона",
        status: "ГЕРМЕТИЧЕН",
        desc: "Основная противовзрывная дверь, дезактивационная камера и огневые точки службы безопасности. Единственный выход на поверхность.",
        log: "Журнал КПП: Давление в шлюзе в норме. Внешний фон стабильно повышен. Разведвыходы санкционируются только совместной подписью Госсовета и Минобороны."
      },
      {
        id: "armory",
        code: "1B",
        name: "АРСЕНАЛ И КАРАУЛ",
        short: "АРСЕНАЛ",
        x: 34, y: 218, w: 162, h: 112,
        clearance: "СЛУЖБА БЕЗОПАСНОСТИ",
        owner: "Министерство обороны",
        staff: "37 чел. (гарнизон и СБ)",
        status: "УСИЛЕННАЯ ОХРАНА",
        desc: "Оружейные комнаты, пункт мониторинга камер, казармы охраны и мастерская обслуживания карабинов и бронежилетов.",
        log: "Сводка СБ: Расход патронов на стрельбище ограничен нормативом Минэкономики. Комитет государственного порядка настаивает на расширении штата караула."
      },
      {
        id: "council",
        code: "1C",
        name: "ЗАЛ ГОССОВЕТА",
        short: "ГОССОВЕТ",
        x: 274, y: 42, w: 220, h: 126,
        clearance: "КАТЕГОРИЯ «А»",
        owner: "Государственный совет",
        staff: "15 чел. (совет и аппарат)",
        status: "АКТИВЕН",
        desc: "Главный зал заседаний и рабочий кабинет Председателя Андрея Валентайна. Здесь проходят совещания глав ведомств и политические прения.",
        log: "Протокол № 118: Повестка дня о подготовке первой экспедиции на поверхность вновь вызвала раскол между Союзом возрождения и Директоратом."
      },
      {
        id: "comms",
        code: "1D",
        name: "УЗЕЛ ДАЛЬНЕЙ СВЯЗИ",
        short: "РАДИОУЗЕЛ",
        x: 274, y: 218, w: 220, h: 112,
        clearance: "КАТЕГОРИЯ «А»",
        owner: "Администрация / Наука",
        staff: "Дежурная смена (4 чел.)",
        status: "НЕТ ОТВЕТА",
        desc: "Правительственные шифровальные стойки, резервные антенны и прослушивание эфира на довоенных частотах Ларвинии и посольств.",
        log: "Дежурный радист: На частотах столицы тишина. В диапазоне пустоши периодически ловятся обрывки неидентифицированных передач, сигнал слабый."
      }
    ],
    corridors: [
      { x: 196, y: 86, w: 78, h: 32 },
      { x: 196, y: 256, w: 78, h: 32 },
      { x: 220, y: 86, w: 32, h: 202 }
    ],
    elevator: { x: 528, y: 150, w: 58, h: 74 }
  },
  {
    id: "L2",
    label: "УРОВЕНЬ -2: ВЕДОМСТВА И АРХИВ",
    depth: "-42 МЕТРА • АДМИНИСТРАТИВНЫЙ ЯРУС",
    rooms: [
      {
        id: "ministries_wing",
        code: "2A",
        name: "КРЫЛО МИНИСТЕРСТВ",
        short: "ВЕДОМСТВА",
        x: 34, y: 42, w: 212, h: 122,
        clearance: "СЛУЖЕБНЫЙ",
        owner: "МВД и Минэкономики",
        staff: "35 чел. (чиновники)",
        status: "РАБОЧИЙ РЕЖИМ",
        desc: "Кабинеты учёта граждан, ордерный стол Минэкономики, канцелярия и комиссия по нормированию пайков и деталей.",
        log: "Минэкономики: Выдача довоенных деталей++ переведена на индивидуальное согласование. Остаток стимуляторов в резерве — на особом контроле."
      },
      {
        id: "archive",
        code: "2B",
        name: "НАЦИОНАЛЬНЫЙ АРХИВ",
        short: "АРХИВ",
        x: 294, y: 42, w: 200, h: 122,
        clearance: "ОСОБЫЙ ДОПУСК",
        owner: "Национальный архив",
        staff: "Архивисты и юристы",
        status: "КЛИМАТ-КОНТРОЛЬ",
        desc: "Огнеупорное хранилище конституции, сводов законов, дипломатических папок, карт довоенных городов и реестров убежищ Ларвинии.",
        log: "Записка архивариуса: Запрошены схемы старой железной дороги и бывших посольств Ларвинии в Сциуле и Ньюсейте."
      },
      {
        id: "medbay",
        code: "2C",
        name: "МЕДИЦИНСКИЙ БЛОК",
        short: "МЕДБЛОК",
        x: 34, y: 216, w: 212, h: 114,
        clearance: "ОБЩИЙ",
        owner: "Медицинский отдел",
        staff: "20 чел. (врачи и фельдшеры)",
        status: "ШТАТНО",
        desc: "Операционная, изолятор, палата лучевой терапии и склад строгого учёта Антирадина, Стимуляторов и базовых препаратов.",
        log: "Главврач: Запасы Антирадина стабильны, но при регулярных вылазках на поверхность расход вырастет втрое."
      },
      {
        id: "warehouse",
        code: "2D",
        name: "ЦЕНТРАЛЬНЫЕ СКЛАДЫ",
        short: "СКЛАДЫ",
        x: 294, y: 216, w: 200, h: 114,
        clearance: "ОРДЕР МИНЭКОНОМИКИ",
        owner: "Отдел снабжения",
        staff: "25 чел. (снабжение)",
        status: "НОРМИРОВАНИЕ",
        desc: "Хранилище консервов, очищенной воды, униформы, инструментов и разобранных узлов для ремонта оборудования.",
        log: "Кладовая № 4: Запасов продовольствия при текущем рационе хватает, но дефицит запасных фильтров и электроники нарастает."
      }
    ],
    corridors: [
      { x: 246, y: 86, w: 48, h: 32 },
      { x: 246, y: 256, w: 48, h: 32 },
      { x: 254, y: 86, w: 32, h: 202 }
    ],
    elevator: { x: 528, y: 150, w: 58, h: 74 }
  },
  {
    id: "L3",
    label: "УРОВЕНЬ -3: ЖИЛОЙ И ТЕХНИЧЕСКИЙ",
    depth: "-64 МЕТРА • ЖИЗНЕОБЕСПЕЧЕНИЕ",
    rooms: [
      {
        id: "living",
        code: "3A",
        name: "ЖИЛОЙ СЕКТОР И СТОЛОВАЯ",
        short: "ЖИЛОЙ БЛОК",
        x: 34, y: 42, w: 216, h: 128,
        clearance: "ОБЩИЙ",
        owner: "Гражданская администрация",
        staff: "85 чел. (семьи и жители)",
        status: "ПЛОТНОЕ ЗАСЕЛЕНИЕ",
        desc: "Жилые блоки сотрудников и их семей, общая столовая, учебный класс для поколения, родившегося уже в комплексе.",
        log: "Наблюдение МВД: В жилом секторе всё чаще собираются сторонники Лиги новой республики и Лиги обновления."
      },
      {
        id: "science",
        code: "3B",
        name: "СЕКТОР МИННАУКИ",
        short: "МИННАУКИ",
        x: 298, y: 42, w: 196, h: 128,
        clearance: "ТЕХНИЧЕСКИЙ",
        owner: "Министерство науки",
        staff: "35 чел. (учёные и инженеры)",
        status: "АКТИВЕН",
        desc: "Лаборатории диагностики, мастерская обслуживания уцелевших Протектронов и Мистеров Помощников, конструкторский отдел.",
        log: "Инженерный отчёт: Мистер Помощник № 4 восстановлен после замены сервопривода. База технократов Центрального директората."
      },
      {
        id: "reactor",
        code: "3C",
        name: "ЭНЕРГОУЗЕЛ И ФИЛЬТРАЦИЯ",
        short: "РЕАКТОР",
        x: 34, y: 218, w: 216, h: 112,
        clearance: "ТЕХДОПУСК",
        owner: "Миннауки / Энергетики",
        staff: "20 чел. (инженеры смены)",
        status: "НАГРУЗКА 78%",
        desc: "Основной генераторный зал, замкнутый контур очистки воздуха и скважинные насосы питьевой воды.",
        log: "Смена № 2: Работает без сбоев, но резервный теплообменник требует профилактической замены прокладок."
      },
      {
        id: "workshops",
        code: "3D",
        name: "РЕМОНТНЫЕ ЦЕХА",
        short: "МАСТЕРСКИЕ",
        x: 298, y: 218, w: 196, h: 112,
        clearance: "СЛУЖЕБНЫЙ",
        owner: "Служба эксплуатации",
        staff: "20 чел. (рабочие)",
        status: "ШТАТНО",
        desc: "Токарные станки, переработка простых деталей в детали+, ремонт труб, вентиляции и бытовых систем комплекса.",
        log: "Мастер цеха: Из металлолома удаётся вытачивать простые узлы, но точную довоенную электронику здесь не сделать."
      }
    ],
    corridors: [
      { x: 250, y: 88, w: 48, h: 32 },
      { x: 250, y: 258, w: 48, h: 32 },
      { x: 258, y: 88, w: 32, h: 202 }
    ],
    elevator: { x: 528, y: 150, w: 58, h: 74 }
  }
];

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
    name: "ЭНЕРГОУЗЕЛ ГРК-01",
    state: "78% / НОРМА",
    note: "Работает в экономичном режиме; замена довоенных контуров невозможна без поставок с поверхности."
  },
  {
    name: "ВОДА И ВЕНТИЛЯЦИЯ",
    state: "СТАБИЛЬНО",
    note: "Замкнутый цикл очистки. Обслуживается дежурной сменой Миннауки и Мистерами Помощниками."
  },
  {
    name: "АВТОМАТИКА",
    state: "ОГРАНИЧЕНА",
    note: "Несколько уцелевших Протектронов у гермошлюза и бытовые Мистеры Помощники на ярусах -2 и -3."
  },
  {
    name: "МЕДИКАМЕНТЫ И ДЕТАЛИ++",
    state: "СТРОГИЙ УЧЁТ",
    note: "Стимуляторы, Антирадин и довоенные узлы выдаются только по ордерам Министерства экономики."
  },
  {
    name: "ВНЕШНЯЯ СВЯЗЬ",
    state: "НЕТ СИГНАЛА",
    note: "Ретрансляторы столицы и посольств молчат с первых суток после Великой войны."
  }
];

const MINISTRIES = [
  {
    code: "01",
    name: "Государственный совет",
    role: "Высшее руководство, выпуск распоряжений, удержание баланса между ведомствами и политическими блоками.",
    staff: "15 чел. (Председатель — А. Валентайн)"
  },
  {
    code: "02",
    name: "Министерство обороны",
    role: "Внутренняя служба охраны, контроль гермошлюза, состояние арсенала и подготовка возможных вылазок.",
    staff: "65 чел. (охрана и СБ)"
  },
  {
    code: "03",
    name: "Министерство внутренних дел",
    role: "Внутренняя дисциплина, соблюдение режима секретности и учёт всех 320 жителей комплекса.",
    staff: "Входит в состав ведомств (35 чел.)"
  },
  {
    code: "04",
    name: "Министерство экономики",
    role: "Поштучный учёт пайков, медикаментов и запасных деталей, распределение фондов и работа складов.",
    staff: "Ведомства + 45 рабочих и снабжения"
  },
  {
    code: "05",
    name: "Министерство науки",
    role: "Поддержка генераторов, фильтрации воздуха и воды, обслуживание Протектронов и Мистеров Помощников.",
    staff: "55 учёных, инженеров и техников"
  },
  {
    code: "06",
    name: "Национальный архив",
    role: "Хранение довоенной конституции, законов, реестров, дипломатических бумаг и схем инфраструктуры Ларвинии.",
    staff: "Закрытый сектор уровня -2"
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
      "Узел дальней связи зафиксировал исчезновение несущих частот столицы и военных округов. Контрольные вызовы в довоенные посольства Ларвинии в Сциуле и Ньюсейте остались без ответа.",
      "Решением оставшегося состава кабинета ГРК-01 переведён в режим автономного сохранения государственности. Гермошлюз уровня -1 заблокирован до особого распоряжения."
    ]
  },
  {
    tag: "ЗАКРЫТАЯ СВОДКА МИНЭКОНОМИКИ // РЕЗЕРВНЫЙ ФОНД",
    title: "Дефицит довоенных деталей высокой точности",
    paragraphs: [
      "Запас довоенных деталей категории ++ внутри бункера не восполняется. Ремонт систем охлаждения и автоматики ведётся за счёт снятия узлов со списанных машин.",
      "Заключение: в обозримом сроке потребуется выход разведывательно-снабженческой группы под прикрытием службы безопасности."
    ]
  },
  {
    tag: "АНАЛИТИЧЕСКАЯ ЗАПИСКА // АППАРАТ ГОССОВЕТА",
    title: "Хрупкий баланс при А. Валентайне",
    paragraphs: [
      "Председатель Государственного совета Андрей Валентайн удерживает управляемость комплекса за счёт лавирования между старыми чиновниками, силовым блоком и технократами.",
      "Любая резкая реформа или введение постоянного чрезвычайного положения способна расколоть 320 обитателей комплекса."
    ]
  }
];

const HACK_WORDS = [
  "БУНКЕР", "БАРЬЕР", "СЕКТОР", "КОНТУР",
  "КОНВОЙ", "СОВЕТЫ", "СЕКРЕТ", "РЕЗЕРВ",
  "РЕЖИМЫ", "ОТЧЕТЫ", "ЗАКОНЫ", "ЗАПАСЫ"
];

const THEMES = [
  { id: "green", label: "ЛЮМИНОФОР: ЗЕЛЁНЫЙ" },
  { id: "amber", label: "ЛЮМИНОФОР: ЯНТАРЬ" },
  { id: "white", label: "ЛЮМИНОФОР: АРХИВ" }
];

const state = {
  activeTab: "lore",
  activeFaction: 0,
  activeFloorIndex: 0,
  activeRoomId: "council",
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
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(32, now + 0.14);
  gain.gain.setValueAtTime(0.52, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);

  const bufferSize = Math.floor(ctx.sampleRate * 0.085);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 540;
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.36, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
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
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(92, now + 0.06);
  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.075);
}

function playKeyBlip(freq = 720) {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.036, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

function returnStampToDock() {
  draggableStamp.classList.remove("is-dragging", "is-slamming");
  draggableStamp.style.position = "";
  draggableStamp.style.left = "";
  draggableStamp.style.top = "";
  stampDock.prepend(draggableStamp);
}

function isOverDropzone(x, y) {
  const rect = stampDropzone.getBoundingClientRect();
  return x >= rect.left - 20 && x <= rect.right + 20 && y >= rect.top - 20 && y <= rect.bottom + 20;
}

function executeStampSequence(agentName) {
  state.isStamped = true;
  nameInput.disabled = true;

  const rect = stampDropzone.getBoundingClientRect();
  draggableStamp.classList.remove("is-dragging");
  draggableStamp.classList.add("is-slamming");
  draggableStamp.style.left = `${rect.left + rect.width / 2 - draggableStamp.offsetWidth / 2}px`;
  draggableStamp.style.top = `${rect.top + rect.height / 2 - draggableStamp.offsetHeight / 2 - 10}px`;

  setTimeout(() => {
    playStampSound();
    stampDropzone.classList.remove("is-over");
    stampDropzone.classList.add("is-stamped");
    paperSheet.classList.remove("sheet-shake");
    void paperSheet.offsetWidth;
    paperSheet.classList.add("sheet-shake");

    gateStatus.textContent = "ПЕЧАТЬ ЗАСВИДЕТЕЛЬСТВОВАНА. ПОДКЛЮЧЕНИЕ К LARVINIA-OS...";
    gateStatus.className = "gate-status is-ok";
    sessionStorage.setItem("ful_agent_name", agentName);
  }, 85);

  setTimeout(() => {
    returnStampToDock();
  }, 440);

  setTimeout(() => {
    runBootSequence(agentName);
  }, 920);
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
  const centerY = y + draggableStamp.offsetHeight * 0.72;
  stampDropzone.classList.toggle("is-over", isOverDropzone(centerX, centerY));
});

function finishDrag(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const rect = draggableStamp.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height * 0.72;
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
    gateStatus.textContent = "ОТКАЗ: сначала впишите ФИО в бланк, затем ставьте печать.";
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
      gateStatus.textContent = "ОТКАЗ: сначала впишите ФИО в бланк.";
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
  liveSignature.textContent = val || "\u00A0";
  if (val) {
    nameInput.classList.remove("input-error");
    gateStatus.textContent = "Бланк заполнен. Перетащите штемпель на поле «М. П.».";
    gateStatus.className = "gate-status";
  }
});

function runBootSequence(agentName) {
  bootOverlay.classList.remove("hidden");
  bootLog.textContent = "";

  const lines = [
    "LARVINIA-OS v4.2 // ЗАПУСК ТЕРМИНАЛА ГРК-01",
    "ПРОВЕРКА ДОПУСКА КАТЕГОРИИ «А» ................ [OK]",
    `ПОЛЬЗОВАТЕЛЬ: ${agentName.toUpperCase()}`,
    "МОНТИРОВАНИЕ КАТАЛОГА НАЦИОНАЛЬНОГО АРХИВА .... [OK]",
    "СИГНАЛ ВНЕШНИХ РЕТРАНСЛЯТОРОВ ................. [НЕТ]",
    "ПЕРЕХОД В РАБОЧИЙ РЕЖИМ..."
  ];

  let idx = 0;
  const timer = setInterval(() => {
    bootLog.textContent += (idx > 0 ? "\n" : "") + lines[idx];
    playKeyBlip(500 + idx * 42);
    idx += 1;

    if (idx >= lines.length) {
      clearInterval(timer);
      setTimeout(() => {
        bootOverlay.classList.add("hidden");
        openTerminal(agentName);
      }, 340);
    }
  }, 180);
}

function renderLoreTab() {
  const el = document.getElementById("tab-lore");
  const historyHtml = STATE_LORE.history.map((p) => `<p>${p}</p>`).join("");
  const vectorsHtml = STATE_LORE.vectors
    .map(
      (v) => `
      <tr>
        <td>&gt; ${v.title}</td>
        <td>${v.desc}</td>
      </tr>`
    )
    .join("");

  el.innerHTML = `
    <div class="sec-bar">
      <h2>${STATE_LORE.title}</h2>
      <span class="sec-code">ОБЪЕКТ: ГРК-01 // ГОСУДАРСТВЕННЫЙ РЕЕСТР</span>
    </div>

    <div class="lore-columns">
      <div>
        <div class="term-block-title">ПОЛИТИЧЕСКИЙ КУРС</div>
        <div class="prose-col" style="margin-bottom: 18px;">
          <p>${STATE_LORE.policy}</p>
        </div>

        <div class="term-block-title">ПРЕДЫСТОРИЯ КОМПЛЕКСА</div>
        <div class="prose-col">${historyHtml}</div>
      </div>

      <aside class="leader-dossier">
        <div class="term-block-title">ГЛАВА ГОСАППАРАТА</div>
        <div class="leader-head">
          <img src="assets/emblem.png" alt="Герб ФУЛ" onerror="this.style.display='none'">
          <div>
            <div class="leader-name">${STATE_LORE.leader.name}</div>
            <div class="leader-sub">${STATE_LORE.leader.rank}</div>
          </div>
        </div>
        <p>${STATE_LORE.leader.note}</p>
      </aside>
    </div>

    <div class="term-block-title">ЧЕТЫРЕ НАПРАВЛЕНИЯ В КУЛУАРАХ ВЕДОМСТВ</div>
    <table class="vectors-table">
      <tbody>${vectorsHtml}</tbody>
    </table>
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
  const f = FACTIONS[index];
  const historyHtml = f.history.map((p) => `<p>${p}</p>`).join("");
  const goalsHtml = f.goals.map((g) => `<li>${g}</li>`).join("");

  dossierContent.innerHTML = `
    <div class="sec-bar">
      <h2>${f.numeral}. ${f.name}</h2>
      <span class="sec-code">${f.code} // ${f.subtitle.toUpperCase()}</span>
    </div>

    <table class="meta-table">
      <tbody>
        <tr><th>ИДЕОЛОГИЯ</th><td>${f.ideology}</td></tr>
        <tr><th>СТОРОННИКИ</th><td>${f.supporters}</td></tr>
      </tbody>
    </table>

    <div class="term-block-title">ИСТОРИЯ ОБЪЕДИНЕНИЯ</div>
    <div class="prose-col" style="margin-bottom: 20px;">${historyHtml}</div>

    <div class="term-block-title">ПРОГРАММНЫЕ ЦЕЛИ</div>
    <ul class="goals-list">${goalsHtml}</ul>

    <div class="slogan-strip">
      <span>ОФИЦИАЛЬНЫЙ ЛОЗУНГ</span>
      <strong>${f.slogan}</strong>
    </div>
  `;
}

function selectFaction(index) {
  state.activeFaction = index;
  playKeyBlip();
  renderFactionNav();
  renderFactionDossier(index);
}

function renderMapTab() {
  const el = document.getElementById("tab-map");
  const floor = BUNKER_FLOORS[state.activeFloorIndex];
  let room = floor.rooms.find((r) => r.id === state.activeRoomId);
  if (!room) {
    room = floor.rooms[0];
    state.activeRoomId = room.id;
  }

  const floorBtns = BUNKER_FLOORS.map(
    (fl, idx) => `
      <button type="button" class="floor-btn ${idx === state.activeFloorIndex ? "active" : ""}" data-floor="${idx}">
        ${fl.id} // ${fl.label.split(": ")[1]}
      </button>
    `
  ).join("");

  const corridorsSvg = floor.corridors
    .map(
      (c) =>
        `<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="rgba(0,0,0,0.55)" stroke="var(--p-dim)" stroke-width="1" stroke-dasharray="4 3" />`
    )
    .join("");

  const roomsSvg = floor.rooms
    .map((r) => {
      const isActive = r.id === room.id;
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h / 2;
      return `
        <g class="map-room ${isActive ? "active" : ""}" data-room="${r.id}">
          <rect class="room-box" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" />
          <text x="${r.x + 10}" y="${r.y + 19}" font-size="11" font-weight="700">[${r.code}]</text>
          <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="13" font-weight="700">${r.short}</text>
          <text x="${cx}" y="${cy + 21}" text-anchor="middle" font-size="10" opacity="0.82">${r.status}</text>
        </g>
      `;
    })
    .join("");

  const elev = floor.elevator;
  const elevSvg = `
    <g>
      <line x1="494" y1="104" x2="${elev.x}" y2="${elev.y + 20}" stroke="var(--p-dim)" stroke-width="1.5" stroke-dasharray="3 3" />
      <line x1="494" y1="274" x2="${elev.x}" y2="${elev.y + elev.h - 20}" stroke="var(--p-dim)" stroke-width="1.5" stroke-dasharray="3 3" />
      <rect x="${elev.x}" y="${elev.y}" width="${elev.w}" height="${elev.h}" fill="rgba(0,0,0,0.6)" stroke="var(--p)" stroke-width="1.4" />
      <line x1="${elev.x}" y1="${elev.y}" x2="${elev.x + elev.w}" y2="${elev.y + elev.h}" stroke="var(--p-dim)" stroke-width="1" />
      <line x1="${elev.x + elev.w}" y1="${elev.y}" x2="${elev.x}" y2="${elev.y + elev.h}" stroke="var(--p-dim)" stroke-width="1" />
      <text x="${elev.x + elev.w / 2}" y="${elev.y + elev.h + 15}" text-anchor="middle" fill="var(--p)" font-size="10" font-family="IBM Plex Mono, monospace">ЛИФТ Ш-1</text>
    </g>
  `;

  el.innerHTML = `
    <div class="map-split">
      <div class="map-canvas-pane">
        <div class="sec-bar" style="margin-bottom: 2px;">
          <h2>${floor.label}</h2>
          <span class="sec-code">${floor.depth}</span>
        </div>

        <div class="floor-bar">${floorBtns}</div>

        <div class="blueprint-frame">
          <svg viewBox="0 0 616 374" class="blueprint-svg" role="img" aria-label="Схема этажа бункера ГРК-01">
            <rect x="14" y="14" width="588" height="346" fill="none" stroke="var(--p-dim)" stroke-width="2" />
            <rect x="20" y="20" width="576" height="334" fill="none" stroke="var(--p-dim)" stroke-width="1" stroke-dasharray="8 6" />
            <text x="26" y="34" fill="var(--p-mid)" font-size="9.5" font-family="IBM Plex Mono, monospace">СЕВЕР ▲ // ПЛАН БТИ ГРК-01 // МАСШТАБ 1:250</text>
            ${corridorsSvg}
            ${elevSvg}
            ${roomsSvg}
          </svg>
        </div>

        <div class="map-legend">
          <span>КЛИК ПО СЕКТОРУ — ПРОСМОТР СВОДКИ</span>
          <span>ШАХТА ЛИФТА Ш-1 СВЯЗЫВАЕТ ВСЕ 3 ЯРУСА</span>
        </div>
      </div>

      <aside class="map-info-pane">
        <div>
          <div class="sec-code" style="margin-bottom: 4px;">СЕКТОР ${room.code} // ${floor.id}</div>
          <h3 style="font-size: 18px;">${room.name}</h3>
        </div>

        <table class="room-specs">
          <tbody>
            <tr><td>СТАТУС</td><td>${room.status}</td></tr>
            <tr><td>ВЕДОМСТВО</td><td>${room.owner}</td></tr>
            <tr><td>ДОПУСК</td><td>${room.clearance}</td></tr>
            <tr><td>ПЕРСОНАЛ</td><td>${room.staff}</td></tr>
          </tbody>
        </table>

        <div>
          <div class="term-block-title">НАЗНАЧЕНИЕ СЕКТОРА</div>
          <p class="room-note">${room.desc}</p>
        </div>

        <div>
          <div class="term-block-title">ПОСЛЕДНЯЯ ЗАПИСЬ</div>
          <div class="room-log">${room.log}</div>
        </div>
      </aside>
    </div>
  `;

  el.querySelectorAll("[data-floor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playKeyBlip(640);
      state.activeFloorIndex = Number(btn.dataset.floor);
      state.activeRoomId = BUNKER_FLOORS[state.activeFloorIndex].rooms[0].id;
      renderMapTab();
    });
  });

  el.querySelectorAll("[data-room]").forEach((node) => {
    node.addEventListener("click", () => {
      playKeyBlip(780);
      state.activeRoomId = node.dataset.room;
      renderMapTab();
    });
  });
}

function renderPopulationTab() {
  const el = document.getElementById("tab-population");
  const total = POPULATION_DATA.reduce((sum, item) => sum + item.count, 0);

  const barsHtml = POPULATION_DATA.map((item) => {
    const pct = Math.round((item.count / total) * 100);
    return `
      <div class="pop-row">
        <div class="pop-row-head">
          <span>${item.label}</span>
          <strong>${item.count} чел. (${pct}%)</strong>
        </div>
        <div class="pop-bar">
          <div class="pop-bar-fill" style="width: ${Math.max(pct * 3.1, 8)}%"></div>
        </div>
      </div>
    `;
  }).join("");

  const sysRows = BUNKER_SYSTEMS.map(
    (s) => `
      <tr>
        <td>
          <strong>${s.name}</strong>
          <span class="sys-note">${s.note}</span>
        </td>
        <td class="sys-state">[${s.state}]</td>
      </tr>
    `
  ).join("");

  el.innerHTML = `
    <div class="sec-bar">
      <h2>Численность комплекса: ${total} человек</h2>
      <span class="sec-code">УЧЁТ МВД И МИНЭКОНОМИКИ</span>
    </div>

    <div class="pop-split">
      <div>
        <div class="term-block-title">РАСПРЕДЕЛЕНИЕ ПО КАТЕГОРИЯМ</div>
        ${barsHtml}
      </div>

      <div>
        <div class="term-block-title">ПОДСИСТЕМЫ ГРК-01</div>
        <table class="sys-table"><tbody>${sysRows}</tbody></table>
      </div>
    </div>
  `;
}

function renderMinistriesTab() {
  const el = document.getElementById("tab-ministries");
  const rows = MINISTRIES.map(
    (m) => `
      <tr>
        <td><strong>${m.code}</strong></td>
        <td><strong>${m.name}</strong></td>
        <td>${m.role}</td>
        <td>${m.staff}</td>
      </tr>
    `
  ).join("");

  el.innerHTML = `
    <div class="sec-bar">
      <h2>Сохранившиеся ведомства Ларвинии</h2>
      <span class="sec-code">СТРУКТУРА ГОСУДАРСТВЕННОГО АППАРАТА</span>
    </div>

    <table class="ministries-table">
      <thead>
        <tr>
          <th>№</th>
          <th>ВЕДОМСТВО</th>
          <th>ЗОНА ОТВЕТСТВЕННОСТИ</th>
          <th>СОСТАВ / БАЗА</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function initHackGame() {
  state.hack.target = HACK_WORDS[Math.floor(Math.random() * HACK_WORDS.length)];
  state.hack.attempts = 4;
  state.hack.locked = false;
  state.hack.usedTokens = new Set();
  state.hack.logs = [
    "> ДОСТУП К СЕКТОРУ «ОМЕГА» ОГРАНИЧЕН.",
    "> ВЫБЕРИТЕ ВЕРНЫЙ ПАРОЛЬ (6 БУКВ).",
    "> ПАРНЫЕ СКОБКИ УБИРАЮТ ЛОЖНЫЕ СЛОВА ИЛИ ВОЗВРАЩАЮТ ПОПЫТКИ."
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
      (f) => `
        <article class="secret-entry">
          <div class="secret-meta">${f.tag}</div>
          <h4>${f.title}</h4>
          ${f.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        </article>
      `
    ).join("");

    el.innerHTML = `
      <div class="sec-bar">
        <h2>Сектор «Омега» — доступ открыт</h2>
        <span class="sec-code">ГРИФ: ОСОБОЙ ВАЖНОСТИ</span>
      </div>
      <div class="secret-list">${filesHtml}</div>
    `;
    return;
  }

  if (!state.hack.target) initHackGame();

  const brackets = ["[..]", "<#>", "{==}", "(::)", "[::]", "<-->"];
  const buildColumn = (startIdx) => {
    let html = "";
    for (let i = startIdx; i < startIdx + 6; i++) {
      const addr = "0xF" + (400 + i * 12).toString(16).toUpperCase();
      const word = HACK_WORDS[i];
      const br = brackets[i % brackets.length];
      const wDis = state.hack.usedTokens.has(word) || state.hack.locked ? "disabled" : "";
      const bDis = state.hack.usedTokens.has(br + i) || state.hack.locked ? "disabled" : "";
      html += `
        <div class="hack-row">
          <span class="hack-addr">${addr}</span>
          <span>$%</span>
          <button type="button" class="hack-token" data-word="${word}" ${wDis}>${word}</button>
          <span>#</span>
          ${i % 2 === 0 ? `<button type="button" class="hack-token" data-trick="${br + i}" data-label="${br}" ${bDis}>${br}</button>` : "<span>..::</span>"}
        </div>
      `;
    }
    return html;
  };

  const blocks = "■ ".repeat(state.hack.attempts).trim() || "0";
  const logsHtml = state.hack.logs.map((line) => `<div>${line}</div>`).join("");

  el.innerHTML = `
    <div class="sec-bar">
      <h2>Терминал спецдоступа «Омега»</h2>
      <span class="sec-code">ТРЕБУЕТСЯ АВТОРИЗАЦИЯ ПАРОЛЕМ</span>
    </div>

    <div class="hack-layout">
      <div class="hack-columns">
        <div>${buildColumn(0)}</div>
        <div>${buildColumn(6)}</div>
      </div>

      <div class="hack-console">
        <div><strong>ПОПЫТОК ОСТАЛОСЬ (${state.hack.attempts}): ${blocks}</strong></div>
        <div class="hack-log">${logsHtml}</div>
        ${
          state.hack.locked
            ? `<button id="hack-reset-btn" type="button" class="floor-btn">[СБРОСИТЬ БЛОКИРОВКУ]</button>`
            : ""
        }
      </div>
    </div>
  `;

  el.querySelectorAll("[data-word]").forEach((btn) => {
    btn.addEventListener("click", () => handleWordAttempt(btn.dataset.word));
  });

  el.querySelectorAll("[data-trick]").forEach((btn) => {
    btn.addEventListener("click", () => handleTrickClick(btn.dataset.trick, btn.dataset.label));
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

  playKeyBlip(300);
  state.hack.attempts -= 1;
  const likeness = countLikeness(word, state.hack.target);
  state.hack.logs.unshift(`> ${word} — ОТКАЗ. СОВПАДЕНИЙ: ${likeness}/6`);

  if (state.hack.attempts <= 0) {
    state.hack.locked = true;
    state.hack.logs.unshift("> ТЕРМИНАЛ ЗАБЛОКИРОВАН. ВЫПОЛНИТЕ СБРОС.");
  }

  renderClassifiedTab();
}

function handleTrickClick(trickId, label) {
  if (state.hack.locked) return;
  state.hack.usedTokens.add(trickId);
  playKeyBlip(860);

  if (state.hack.attempts < 4 && Math.random() < 0.35) {
    state.hack.attempts = 4;
    state.hack.logs.unshift(`> ${label} — ПОПЫТКИ ВОССТАНОВЛЕНЫ.`);
  } else {
    const duds = HACK_WORDS.filter((w) => w !== state.hack.target && !state.hack.usedTokens.has(w));
    if (duds.length > 0) {
      const removed = duds[Math.floor(Math.random() * duds.length)];
      state.hack.usedTokens.add(removed);
      state.hack.logs.unshift(`> ${label} — СНЯТ ЛОЖНЫЙ ПАРОЛЬ [${removed}].`);
    } else {
      state.hack.logs.unshift(`> ${label} — ПУСТО.`);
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
  userBadge.textContent = `СЕССИЯ: ${agentName.toUpperCase()}`;
  gateScreen.classList.add("hidden");
  terminalScreen.classList.remove("hidden");
  renderLoreTab();
  renderFactionNav();
  renderFactionDossier(state.activeFaction);
  renderMapTab();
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
  soundToggle.textContent = state.soundEnabled ? "ДИНАМИК: ВКЛ" : "ДИНАМИК: ВЫКЛ";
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
  liveSignature.textContent = "\u00A0";
  stampDropzone.classList.remove("is-stamped", "is-over");
  returnStampToDock();
  gateStatus.textContent = "Впишите имя в бланк и перетащите печать на поле «М. П.».";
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
  termClock.textContent = new Date().toTimeString().slice(0, 8);
}
updateClock();
setInterval(updateClock, 1000);

const savedName = sessionStorage.getItem("ful_agent_name");
if (savedName) {
  openTerminal(savedName);
}