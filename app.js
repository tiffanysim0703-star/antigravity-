// Initial static world data for first load
const defaultDatabase = {
  factions: [
    {
      id: "f-1",
      type: "faction",
      title: "아발론 마법 학회",
      description: "고대 룬 마법과 에테르 에너지를 연구하고 관리하는 학술 단체.",
      content: "아발론 마법 학회는 수세기 동안 마법의 질서를 유지해 온 정점에 서 있는 기관입니다. 대현자들이 이끄는 이 학회는 에테르 균열을 봉인하고 마법 훈련을 통제합니다. 그러나 최근 연구 중인 금단 마법 연구의 여파로 내부 분열 조짐이 보이고 있습니다.",
      tags: ["마법", "학술", "에테르"],
      createdByUser: false
    },
    {
      id: "f-2",
      type: "faction",
      title: "황혼의 기사단",
      description: "대륙의 경계지에서 차원 괴수들의 침입을 묵묵히 저지하는 철벽의 성벽 군대.",
      content: "황혼의 기사단은 전설적인 성기사 잭스 아이언클로우의 지휘 아래 가동됩니다. 마법 학회와 협력하면서도, 그들의 인체 마법 실험이나 급진적 기계 개조에는 회의적입니다. 고독하지만 타협 없는 도덕적 규율을 가지고 있습니다.",
      tags: ["기사", "보호", "무소속"],
      createdByUser: false
    },
    {
      id: "f-3",
      type: "faction",
      title: "사이버 바이오네틱스",
      description: "인공지능과 인체 개조 공학을 숭상하는 첨단 기술 연합.",
      content: "사이버 바이오네틱스는 마법의 불가해성을 종식하고 오로지 수학과 물리학, 기술 발전만으로 인류의 영생을 달성하고자 하는 기업형 세력입니다. 마법 연합체와 사사건건 대립하며, 생체 칩 이식과 신경망 가속 기술을 특징으로 합니다.",
      tags: ["기술", "사이보그", "미래"],
      createdByUser: false
    }
  ],
  characters: [
    {
      id: "c-1",
      type: "character",
      title: "릴리스 발렌타인 (Lilith)",
      faction: "아발론 마법 학회",
      description: "금단의 역사와 고대 유적 해석의 권위자인 천재 대마법사.",
      content: "릴리스는 15세의 어린 나이에 학회 마도서의 비밀 해석을 완료한 기재입니다. 에테르 폭발 사고 당시 부모를 잃고 대현자들의 손에 길러졌습니다. 현재는 세계의 균열을 복구하기 위해 위험을 감수하고 고대 유적들을 단독으로 탐사하고 있습니다.",
      tags: ["마법사", "대현자", "고대탐사"],
      createdByUser: false
    },
    {
      id: "c-2",
      type: "character",
      title: "잭스 아이언클로우 (Jax)",
      faction: "황혼의 기사단",
      description: "기사단을 이끄는 고결한 사령관이자 철의 심장을 가진 자.",
      content: "잭스는 마수 대침공 때 한쪽 팔을 잃었으나 마법 의수를 정밀 가공하여 더욱 강력한 검사로 태어났습니다. 차가운 태도와 무자비한 규율을 가졌지만 대원들의 목숨을 그 누구보다 아끼는 사내입니다.",
      tags: ["기사", "지휘관", "검사"],
      createdByUser: false
    },
    {
      id: "c-3",
      type: "character",
      title: "사이퍼-X (Cypher-X)",
      faction: "사이버 바이오네틱스",
      description: "육신을 가상 데이터망에 이식해 살아가는 전설적인 디지털 유령.",
      content: "원래는 평범한 해커였으나 사이버 바이오네틱스 연구실 침입 중 영혼이 양자 서버로 업로드되어 생물학적 사망을 맞이했습니다. 현재는 인공 바디에 의지하여 필요에 따라 네트워크와 실재를 무한히 넘나들며 해킹 임무를 수행합니다.",
      tags: ["해커", "AI", "정보기술"],
      createdByUser: false
    }
  ],
  lore: [
    {
      id: "l-1",
      type: "lore",
      title: "에테르 폭발 대참사",
      period: "신기원 12년",
      description: "고대 원소 폭발로 인해 세계에 거대한 다차원 균열이 찢겨나간 사건.",
      content: "초기 과학자들과 마법사들이 차원의 문을 열기 위해 지나치게 많은 마나 에너지를 압축하다 통제력을 잃었습니다. 폭발은 대륙의 1/3을 불모지로 만들었으며, 이때 생겨난 '에테르 균열'을 통해 외계 마수들이 등장하기 시작했습니다.",
      tags: ["대참사", "에테르", "역사"],
      createdByUser: false
    },
    {
      id: "l-2",
      type: "lore",
      title: "마법-기술 대협정 체결",
      period: "신기원 180년",
      description: "기술 제국과 마법 연맹이 영토 분쟁을 멈추고 공존을 시작한 해.",
      content: "끊임없는 소모전에 지친 양 세력은 세계관의 붕괴를 막기 위해 휴전 조약인 '마법-기술 공동 대협정'을 체결하였습니다. 이로 인해 마도 공학(Magitech)이라는 융합 기술이 발전하게 되는 토대가 마련되었습니다.",
      tags: ["평화협정", "역사", "마도공학"],
      createdByUser: false
    }
  ]
};

// State Manager
let db = {};
let activeSection = "welcome";
let activeThemePreset = "light";
let customBgOverride = null;

// Initialize Web App
document.addEventListener("DOMContentLoaded", () => {
  initDatabase();
  renderAll();
  setupEventListeners();
  
  // Apply saved theme settings
  const savedTheme = localStorage.getItem("theme_preset") || "light";
  const savedBg = localStorage.getItem("custom_bg_color");
  applyThemePreset(savedTheme);
  if (savedBg) {
    customBgOverride = savedBg;
    document.getElementById("custom-bg-color").value = savedBg;
    document.getElementById("color-hex-val").textContent = savedBg;
    applyCustomBackground(savedBg);
  }
});

// Database Initialization
function initDatabase() {
  const localData = localStorage.getItem("aetherium_wiki_db");
  if (localData) {
    try {
      db = JSON.parse(localData);
      // Fallback merge just in case data gets corrupted
      if (!db.factions || !db.characters || !db.lore) {
        db = defaultDatabase;
        saveDatabase();
      }
    } catch (e) {
      db = defaultDatabase;
      saveDatabase();
    }
  } else {
    db = defaultDatabase;
    saveDatabase();
  }
}

function saveDatabase() {
  localStorage.setItem("aetherium_wiki_db", JSON.stringify(db));
  updateStats();
}

// Rendering Engine
function renderAll() {
  renderFactions();
  renderCharacters();
  renderLore();
  renderTags();
  updateStats();
}

// Stats counter updater
function updateStats() {
  document.getElementById("stat-factions-count").textContent = db.factions.length;
  document.getElementById("stat-characters-count").textContent = db.characters.length;
  document.getElementById("stat-lores-count").textContent = db.lore.length;
}

// Render Factions Grid
function renderFactions() {
  const container = document.getElementById("factions-list");
  container.innerHTML = "";
  
  db.factions.forEach(fac => {
    const card = document.createElement("div");
    card.className = "faction-card";
    if (fac.createdByUser) card.classList.add("custom-user-card");
    
    card.innerHTML = `
      <div class="faction-icon"><i class="fa-solid fa-shield-halved"></i></div>
      <h3 class="faction-name">${escapeHTML(fac.title)}</h3>
      <p class="faction-desc">${escapeHTML(fac.description)}</p>
      ${fac.createdByUser ? '<span style="font-size:0.75rem; color:var(--text-tertiary); display:block; margin-top:1rem;"><i class="fa-solid fa-user-edit"></i> 작성자 창작설정</span>' : ''}
    `;
    
    card.addEventListener("click", () => showDetailModal(fac));
    container.appendChild(card);
  });
}

// Render Characters Grid with optional search filter
function renderCharacters(searchQuery = "", tagFilter = "all") {
  const container = document.getElementById("characters-list");
  container.innerHTML = "";
  
  const filtered = db.characters.filter(char => {
    // Check search query
    const matchQuery = searchQuery === "" || 
      char.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      char.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      char.faction.toLowerCase().includes(searchQuery.toLowerCase()) ||
      char.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
    // Check tag filter
    const matchTag = tagFilter === "all" || char.tags.includes(tagFilter);
    
    return matchQuery && matchTag;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 3rem; color: var(--text-secondary);">해당 검색 조건에 맞는 인물이 없습니다.</div>`;
    return;
  }

  filtered.forEach(char => {
    const card = document.createElement("div");
    card.className = "character-card";
    
    const factionTag = char.faction ? `<span class="char-faction-tag">${escapeHTML(char.faction)}</span>` : "";
    const tagsHtml = char.tags.map(t => `<span class="char-tag">#${escapeHTML(t)}</span>`).join("");
    
    card.innerHTML = `
      <div>
        ${factionTag}
        <h3 class="char-name">${escapeHTML(char.title)}</h3>
        <p class="char-desc">${escapeHTML(char.description)}</p>
      </div>
      <div>
        <div class="char-tags">${tagsHtml}</div>
        ${char.createdByUser ? '<div style="font-size:0.7rem; color:var(--text-tertiary); margin-top:0.75rem;"><i class="fa-solid fa-user-edit"></i> 창작설정</div>' : ''}
      </div>
    `;
    
    card.addEventListener("click", () => showDetailModal(char));
    container.appendChild(card);
  });
}

// Render Lore Timeline
function renderLore() {
  const container = document.getElementById("lore-list");
  container.innerHTML = "";
  
  db.lore.forEach(item => {
    const timelineItem = document.createElement("div");
    timelineItem.className = "lore-item";
    
    timelineItem.innerHTML = `
      <div class="lore-node"></div>
      <div class="lore-header">
        <span class="lore-period">${escapeHTML(item.period)}</span>
        <h3 class="lore-title">${escapeHTML(item.title)}</h3>
      </div>
      <p class="lore-desc">${escapeHTML(item.description)}</p>
      ${item.createdByUser ? '<span style="font-size:0.72rem; color:var(--text-tertiary); display:block; margin-top:0.5rem;"><i class="fa-solid fa-user-edit"></i> 창작설정</span>' : ''}
    `;
    
    timelineItem.addEventListener("click", () => showDetailModal(item));
    container.appendChild(timelineItem);
  });
}

// Gather unique tags and render search filter buttons
function renderTags() {
  const tagsContainer = document.getElementById("characters-tag-filters");
  const currentActiveTag = tagsContainer.querySelector(".tag-filter-btn.active")?.dataset.filter || "all";
  
  tagsContainer.innerHTML = `<button class="tag-filter-btn ${currentActiveTag === "all" ? "active" : ""}" data-filter="all">전체보기</button>`;
  
  // Set of all unique tags
  const tags = new Set();
  db.characters.forEach(char => {
    char.tags.forEach(t => {
      if (t.trim()) tags.add(t.trim());
    });
  });
  
  tags.forEach(tag => {
    const btn = document.createElement("button");
    btn.className = `tag-filter-btn ${currentActiveTag === tag ? "active" : ""}`;
    btn.dataset.filter = tag;
    btn.textContent = `#${tag}`;
    
    btn.addEventListener("click", () => {
      tagsContainer.querySelectorAll(".tag-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const searchQuery = document.getElementById("character-search").value;
      renderCharacters(searchQuery, tag);
    });
    
    tagsContainer.appendChild(btn);
  });
}

// Detail View Modal Manager
function showDetailModal(entry) {
  const modal = document.getElementById("detail-modal");
  
  document.getElementById("detail-title").textContent = entry.title;
  document.getElementById("detail-description").textContent = entry.description;
  document.getElementById("detail-content").textContent = entry.content;
  
  // Customization of subheadings based on entry type
  const subtitle = document.getElementById("detail-subtitle");
  const badge = document.getElementById("detail-badge");
  
  if (entry.type === "character") {
    subtitle.innerHTML = `<i class="fa-solid fa-shield-halved"></i> 소속: <strong>${escapeHTML(entry.faction)}</strong>`;
    badge.textContent = "CHARACTER PROFILES";
  } else if (entry.type === "faction") {
    subtitle.innerHTML = `<i class="fa-solid fa-flag"></i> 메이저 세력`;
    badge.textContent = "FACTION / NATION";
  } else if (entry.type === "lore") {
    subtitle.innerHTML = `<i class="fa-solid fa-clock"></i> 연대 사건: <strong>${escapeHTML(entry.period)}</strong>`;
    badge.textContent = "HISTORICAL LORE";
  }

  // Tags
  const tagsContainer = document.getElementById("detail-tags");
  tagsContainer.innerHTML = entry.tags.map(t => `<span class="char-tag">#${escapeHTML(t)}</span>`).join("");

  // Setup Delete Button behavior
  const deleteBtn = document.getElementById("delete-entry-btn");
  if (entry.createdByUser) {
    deleteBtn.style.display = "flex";
    deleteBtn.onclick = () => {
      if (confirm(`'${entry.title}' 기록을 영구적으로 보관함에서 삭제하시겠습니까?`)) {
        deleteEntry(entry);
        closeModal(modal);
      }
    };
  } else {
    // Static system default values cannot be deleted to preserve prototype basics
    deleteBtn.style.display = "none";
  }

  modal.classList.add("active");
}

function deleteEntry(entry) {
  if (entry.type === "character") {
    db.characters = db.characters.filter(c => c.id !== entry.id);
  } else if (entry.type === "faction") {
    db.factions = db.factions.filter(f => f.id !== entry.id);
  } else if (entry.type === "lore") {
    db.lore = db.lore.filter(l => l.id !== entry.id);
  }
  saveDatabase();
  renderAll();
}

// Add New Custom Entry to Database
function addNewEntry(formData) {
  const type = formData.type;
  const newId = `${type.charAt(0)}-${Date.now()}`;
  
  const tags = formData.tags
    .split(",")
    .map(t => t.trim())
    .filter(t => t.length > 0);
    
  const newObj = {
    id: newId,
    type: type,
    title: formData.title,
    description: formData.description,
    content: formData.content,
    tags: tags,
    createdByUser: true
  };
  
  if (type === "character") {
    newObj.faction = formData.faction || "무소속";
    db.characters.push(newObj);
  } else if (type === "faction") {
    db.factions.push(newObj);
  } else if (type === "lore") {
    newObj.period = formData.period || "미확인 연대";
    db.lore.push(newObj);
  }
  
  saveDatabase();
  renderAll();
  
  // Jump to that section so user sees the newly added card
  document.querySelector(`[data-section=${type}s]`).click();
}

// Event Listeners Setup
function setupEventListeners() {
  // Navigation Section Toggles
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      
      navLinks.forEach(nl => nl.classList.remove("active"));
      link.classList.add("active");
      
      // Hide all sections
      document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
      
      const targetSection = link.dataset.section;
      const sectionEl = document.getElementById(`${targetSection}-section`);
      if (sectionEl) {
        sectionEl.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      
      // Close mobile navigation drawer if open
      document.getElementById("sidebar").classList.remove("active");
    });
  });

  // Mobile Hamburger
  document.getElementById("hamburger-menu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("active");
  });

  // Theme Preset Switchers
  const themeBtns = document.querySelectorAll(".theme-btn");
  themeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      themeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const presetName = btn.dataset.preset;
      applyThemePreset(presetName);
    });
  });

  // Background Customizer Input (Realtime adaptation)
  const bgInput = document.getElementById("custom-bg-color");
  bgInput.addEventListener("input", (e) => {
    const val = e.target.value;
    document.getElementById("color-hex-val").textContent = val;
    customBgOverride = val;
    localStorage.setItem("custom_bg_color", val);
    applyCustomBackground(val);
  });

  // Reset System Settings
  document.getElementById("reset-settings").addEventListener("click", () => {
    if (confirm("모든 테마 스타일과 커스텀 배경을 기본값으로 복원할까요? (저장한 카드는 삭제되지 않습니다)")) {
      localStorage.removeItem("theme_preset");
      localStorage.removeItem("custom_bg_color");
      
      customBgOverride = null;
      document.getElementById("custom-bg-color").value = "#f8fafc";
      document.getElementById("color-hex-val").textContent = "#f8fafc";
      
      themeBtns.forEach(b => b.classList.remove("active"));
      document.querySelector('[data-preset="light"]').classList.add("active");
      applyThemePreset("light");
    }
  });

  // Export Database to CSV
  document.getElementById("export-csv-btn").addEventListener("click", () => {
    exportToCSV();
  });

  // Search Interaction
  const searchInput = document.getElementById("character-search");
  const clearSearchBtn = document.getElementById("clear-search");
  
  searchInput.addEventListener("input", (e) => {
    const val = e.target.value;
    clearSearchBtn.style.display = val ? "block" : "none";
    
    const activeTag = document.getElementById("characters-tag-filters").querySelector(".tag-filter-btn.active")?.dataset.filter || "all";
    renderCharacters(val, activeTag);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    const activeTag = document.getElementById("characters-tag-filters").querySelector(".tag-filter-btn.active")?.dataset.filter || "all";
    renderCharacters("", activeTag);
    searchInput.focus();
  });

  // Modals Open & Close
  const createModal = document.getElementById("create-modal");
  const detailModal = document.getElementById("detail-modal");
  
  document.getElementById("open-create-modal-btn").addEventListener("click", () => {
    createModal.classList.add("active");
  });
  
  document.getElementById("hero-create-btn").addEventListener("click", () => {
    createModal.classList.add("active");
  });

  document.getElementById("close-create-modal").addEventListener("click", () => closeModal(createModal));
  document.getElementById("btn-cancel-create").addEventListener("click", () => closeModal(createModal));
  
  document.getElementById("close-detail-modal").addEventListener("click", () => closeModal(detailModal));
  document.getElementById("close-detail-modal-btn").addEventListener("click", () => closeModal(detailModal));

  // Close when clicking overlay backgrounds
  window.addEventListener("click", (e) => {
    if (e.target === createModal) closeModal(createModal);
    if (e.target === detailModal) closeModal(detailModal);
  });

  // Keyboard accessibility
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(createModal);
      closeModal(detailModal);
    }
  });

  // Creation Form Dynamic Field Display by Selected Type
  const entryTypeSelect = document.getElementById("entry-type");
  entryTypeSelect.addEventListener("change", (e) => {
    const type = e.target.value;
    const charFields = document.querySelector(".character-fields");
    const loreFields = document.querySelector(".lore-fields");
    const lblTitle = document.getElementById("lbl-entry-title");
    const inputTitle = document.getElementById("entry-title");

    if (type === "character") {
      charFields.style.display = "block";
      loreFields.style.display = "none";
      lblTitle.textContent = "인물 이름 *";
      inputTitle.placeholder = "인물의 풀네임 또는 예명을 적어주세요";
    } else if (type === "faction") {
      charFields.style.display = "none";
      loreFields.style.display = "none";
      lblTitle.textContent = "세력 / 국가 명칭 *";
      inputTitle.placeholder = "연맹, 왕국, 기업 혹은 길드명";
    } else if (type === "lore") {
      charFields.style.display = "none";
      loreFields.style.display = "block";
      lblTitle.textContent = "역사적 기록 명칭 *";
      inputTitle.placeholder = "역사적 사건의 제목";
    }
  });

  // Submit New Entry Form
  document.getElementById("creation-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const formData = {
      type: document.getElementById("entry-type").value,
      title: document.getElementById("entry-title").value,
      faction: document.getElementById("entry-faction").value,
      period: document.getElementById("entry-period").value,
      tags: document.getElementById("entry-tags").value,
      description: document.getElementById("entry-description").value,
      content: document.getElementById("entry-content").value
    };
    
    addNewEntry(formData);
    
    // Reset form and close
    e.target.reset();
    closeModal(createModal);
    
    // Reset selection defaults
    entryTypeSelect.dispatchEvent(new Event("change"));
  });
}

function closeModal(modalEl) {
  modalEl.classList.remove("active");
}

// Theme Switcher & Engine
function applyThemePreset(preset) {
  activeThemePreset = preset;
  localStorage.setItem("theme_preset", preset);
  
  // Clear classes from body
  document.body.className = "";
  document.body.classList.add(`theme-${preset}`);
  
  // Set button state
  document.querySelectorAll(".theme-btn").forEach(btn => {
    if (btn.dataset.preset === preset) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Re-sync with background color slider
  if (customBgOverride) {
    applyCustomBackground(customBgOverride);
  } else {
    // Clear inline custom background variables
    document.body.style.removeProperty("--bg-primary");
    document.body.style.removeProperty("--bg-secondary");
    document.body.style.removeProperty("--bg-tertiary");
    document.body.style.removeProperty("--text-primary");
    document.body.style.removeProperty("--text-secondary");
    document.body.style.removeProperty("--text-tertiary");
    document.body.style.removeProperty("--border-color");
  }
}

// Dynamic Hex Background Color Processor
function applyCustomBackground(hexColor) {
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  
  // Calculate relative luminance/brightness of background
  // Using standard formula: Y = 0.299 R + 0.587 G + 0.114 B
  const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
  
  // Apply primary background override
  document.body.style.setProperty("--bg-primary", hexColor);
  
  // Compute matching shades based on color brightness (Adaptive text and subcomponents)
  if (brightness > 130) {
    // Light Background: Adapt text/subcomponents to Dark shades
    const secondaryColor = darkenColor(r, g, b, 0.05); // slightly darker for panels
    const tertiaryColor = darkenColor(r, g, b, 0.1);  // darker for hover/inputs
    const border = darkenColor(r, g, b, 0.15);
    
    document.body.style.setProperty("--bg-secondary", secondaryColor);
    document.body.style.setProperty("--bg-tertiary", tertiaryColor);
    document.body.style.setProperty("--border-color", border);
    document.body.style.setProperty("--text-primary", "#0f172a");
    document.body.style.setProperty("--text-secondary", "#334155");
    document.body.style.setProperty("--text-tertiary", "#64748b");
  } else {
    // Dark Background: Adapt text/subcomponents to Light shades
    const secondaryColor = lightenColor(r, g, b, 0.08); // slightly lighter for panels
    const tertiaryColor = lightenColor(r, g, b, 0.15);  // lighter for hover/inputs
    const border = lightenColor(r, g, b, 0.22);
    
    document.body.style.setProperty("--bg-secondary", secondaryColor);
    document.body.style.setProperty("--bg-tertiary", tertiaryColor);
    document.body.style.setProperty("--border-color", border);
    document.body.style.setProperty("--text-primary", "#f8fafc");
    document.body.style.setProperty("--text-secondary", "#cbd5e1");
    document.body.style.setProperty("--text-tertiary", "#64748b");
  }
}

// Hex Helper Utilities
function lightenColor(r, g, b, percent) {
  const newR = Math.min(255, Math.floor(r + (255 - r) * percent));
  const newG = Math.min(255, Math.floor(g + (255 - g) * percent));
  const newB = Math.min(255, Math.floor(b + (255 - b) * percent));
  return `rgb(${newR}, ${newG}, ${newB})`;
}

function darkenColor(r, g, b, percent) {
  const newR = Math.max(0, Math.floor(r * (1 - percent)));
  const newG = Math.max(0, Math.floor(g * (1 - percent)));
  const newB = Math.max(0, Math.floor(b * (1 - percent)));
  return `rgb(${newR}, ${newG}, ${newB})`;
}

// Simple HTML escaping helper for user creations
function escapeHTML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Export database content to Excel-friendly CSV with UTF-8 BOM
function exportToCSV() {
  const headers = ["유형(Type)", "이름/제목(Title)", "소속/연대(Faction/Period)", "태그(Tags)", "요약설명(Description)", "상세내용(Content)", "사용자생성여부(CreatedByUser)"];
  
  let csvRows = [];
  csvRows.push(headers.map(h => escapeCSVField(h)).join(","));

  // Add Factions
  db.factions.forEach(f => {
    csvRows.push([
      "세력(Faction)",
      f.title,
      "",
      f.tags.join("; "),
      f.description,
      f.content,
      f.createdByUser ? "YES" : "NO"
    ].map(field => escapeCSVField(field)).join(","));
  });

  // Add Characters
  db.characters.forEach(c => {
    csvRows.push([
      "인물(Character)",
      c.title,
      c.faction,
      c.tags.join("; "),
      c.description,
      c.content,
      c.createdByUser ? "YES" : "NO"
    ].map(field => escapeCSVField(field)).join(","));
  });

  // Add Lore
  db.lore.forEach(l => {
    csvRows.push([
      "역사(Lore)",
      l.title,
      l.period,
      l.tags.join("; "),
      l.description,
      l.content,
      l.createdByUser ? "YES" : "NO"
    ].map(field => escapeCSVField(field)).join(","));
  });

  const csvString = csvRows.join("\n");
  
  // Create blob with UTF-8 BOM (Byte Order Mark) to ensure Excel displays Korean characters correctly
  const blob = new Blob(["\uFEFF" + csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `aetherium_wiki_backup_${new Date().toISOString().slice(0,10)}.csv`);
  link.style.visibility = "hidden";
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapeCSVField(val) {
  if (val === undefined || val === null) return "";
  let str = String(val);
  
  // If field contains comma, double-quotes or newlines, escape it by wrapping in double quotes
  if (str.includes(",") || str.includes("\"") || str.includes("\n") || str.includes("\r")) {
    str = str.replace(/"/g, '""'); // escape double quotes
    return `"${str}"`;
  }
  return str;
}

