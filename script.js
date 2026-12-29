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

const state = {
  activeIndex: 0,
  soundEnabled: true,
  theme: "green",
  audioCtx: null
};

const gateScreen = document.getElementById("gate-screen");
const paperSheet = document.getElementById("paper-sheet");
const nameInput = document.getElementById("agent-name");
const liveSignature = document.getElementById("live-signature");
const stampTrigger = document.getElementById("stamp-trigger");
const gateStatus = document.getElementById("gate-status");
const crtFlash = document.getElementById("crt-flash");
const terminalScreen = document.getElementById("terminal-screen");
const userBadge = document.getElementById("user-badge");
const themeToggle = document.getElementById("theme-toggle");
const soundToggle = document.getElementById("sound-toggle");
const resetGateBtn = document.getElementById("reset-gate");
const factionNav = document.getElementById("faction-nav");
const dossierContent = document.getElementById("dossier-content");

function getAudioContext() {
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      state.audioCtx = new AudioCtx();
    }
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
  osc.frequency.setValueAtTime(145, now);
  osc.frequency.exponentialRampToValueAtTime(36, now + 0.14);

  gain.gain.setValueAtTime(0.45, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.17);

  const bufferSize = Math.floor(ctx.sampleRate * 0.09);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 650;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.32, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
}

function playKeyBlip() {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(740, now);
  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

function playBootSound() {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(110, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.22);

  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);
}

function renderNav() {
  factionNav.innerHTML = "";
  FACTIONS.forEach((faction, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-item" + (index === state.activeIndex ? " active" : "");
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

function renderDossier(index) {
  const faction = FACTIONS[index];
  const historyHtml = faction.history.map((paragraph) => `<p>${paragraph}</p>`).join("");
  const goalsHtml = faction.goals.map((goal) => `<li>${goal}</li>`).join("");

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
  if (index === state.activeIndex && dossierContent.innerHTML !== "") return;
  state.activeIndex = index;
  playKeyBlip();
  renderNav();
  renderDossier(index);
}

function openTerminal(agentName) {
  userBadge.textContent = `ДОПУСК: ${agentName.toUpperCase()}`;
  gateScreen.classList.add("hidden");
  terminalScreen.classList.remove("hidden");
  renderNav();
  renderDossier(state.activeIndex);
}

function handleStamp() {
  const cleanName = nameInput.value.trim();

  if (!cleanName) {
    nameInput.classList.remove("input-error");
    void nameInput.offsetWidth;
    nameInput.classList.add("input-error");
    gateStatus.textContent = "ОШИБКА: сначала впишите имя в строку документа.";
    gateStatus.className = "gate-status is-error";
    nameInput.focus();
    return;
  }

  nameInput.disabled = true;
  stampTrigger.disabled = true;
  stampTrigger.classList.add("is-stamped");
  paperSheet.classList.remove("sheet-shake");
  void paperSheet.offsetWidth;
  paperSheet.classList.add("sheet-shake");

  playStampSound();

  gateStatus.textContent = "ПЕЧАТЬ ПРИНЯТА. ИНИЦИАЛИЗАЦИЯ ТЕРМИНАЛА LARVINIA-OS...";
  gateStatus.className = "gate-status is-ok";

  sessionStorage.setItem("ful_agent_name", cleanName);

  setTimeout(() => {
    playBootSound();
    crtFlash.classList.add("active");
  }, 850);

  setTimeout(() => {
    openTerminal(cleanName);
  }, 1150);

  setTimeout(() => {
    crtFlash.classList.remove("active");
  }, 1550);
}

nameInput.addEventListener("input", () => {
  const val = nameInput.value.trim();
  liveSignature.textContent = val || "—";
  if (val) {
    nameInput.classList.remove("input-error");
    gateStatus.textContent = "Документ заполнен. Нажмите на поле М.П., чтобы поставить печать.";
    gateStatus.className = "gate-status";
  }
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    stampTrigger.focus();
    gateStatus.textContent = "Теперь нажмите на поле М.П., чтобы хлопнуть печатью.";
    gateStatus.className = "gate-status";
  }
});

stampTrigger.addEventListener("click", handleStamp);

themeToggle.addEventListener("click", () => {
  playKeyBlip();
  if (state.theme === "green") {
    state.theme = "amber";
    document.documentElement.setAttribute("data-theme", "amber");
    themeToggle.textContent = "[ЭКРАН: ЯНТАРЬ]";
  } else {
    state.theme = "green";
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "[ЭКРАН: ЗЕЛЁНЫЙ]";
  }
});

soundToggle.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundToggle.textContent = state.soundEnabled ? "[ЗВУК: ВКЛ]" : "[ЗВУК: ВЫКЛ]";
  if (state.soundEnabled) playKeyBlip();
});

resetGateBtn.addEventListener("click", () => {
  playKeyBlip();
  sessionStorage.removeItem("ful_agent_name");
  terminalScreen.classList.add("hidden");
  gateScreen.classList.remove("hidden");
  nameInput.disabled = false;
  stampTrigger.disabled = false;
  stampTrigger.classList.remove("is-stamped");
  nameInput.value = "";
  liveSignature.textContent = "—";
  gateStatus.textContent = "Впишите имя и нажмите на поле печати для заверения документа.";
  gateStatus.className = "gate-status";
  nameInput.focus();
});

document.addEventListener("keydown", (event) => {
  if (terminalScreen.classList.contains("hidden")) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    const next = (state.activeIndex + 1) % FACTIONS.length;
    selectFaction(next);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    const prev = (state.activeIndex - 1 + FACTIONS.length) % FACTIONS.length;
    selectFaction(prev);
  }
});

const savedName = sessionStorage.getItem("ful_agent_name");
if (savedName) {
  openTerminal(savedName);
}