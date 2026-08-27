const plants = [
  {
    id: "tulsi",
    name: "Tulsi",
    botanical: "Ocimum tenuiflorum",
    commonNames: ["Holy Basil", "Tulasi"],
    systems: ["Ayurveda", "Homeopathy"],
    primarySystem: "Ayurveda",
    region: "Pan-India",
    habitat: "Warm tropical courtyards, temple gardens, and well-drained home plots",
    uses: ["Immunity", "Respiratory", "Stress Relief"],
    cultivation: "Grow in full to partial sunlight with light but regular watering. Pinching flower spikes encourages bushier growth.",
    summary: "A revered adaptogenic herb valued for respiratory comfort, immunity support, and sattvic wellness rituals.",
    audio: "Tulsi is celebrated in Ayurveda as a sacred plant that supports immunity, breathing comfort, and mental clarity.",
    video: "Guided clip: A short lesson on how Tulsi leaves are harvested, dried, and infused for daily wellness routines.",
    color: { primary: "#4d7a35", secondary: "#91c975", flower: "#d9d091" }
  },
  {
    id: "ashwagandha",
    name: "Ashwagandha",
    botanical: "Withania somnifera",
    commonNames: ["Indian Ginseng", "Winter Cherry"],
    systems: ["Ayurveda", "Unani"],
    primarySystem: "Ayurveda",
    region: "Northwest India",
    habitat: "Dry subtropical regions with sandy, well-drained soil",
    uses: ["Stress Relief", "Vitality", "Sleep Support"],
    cultivation: "Prefers dry climates and moderate watering. Harvest roots after the berries ripen and leaves begin to dry.",
    summary: "A restorative rasayana herb known for resilience, stamina, and calming support in traditional formulations.",
    audio: "Ashwagandha root is traditionally used to support resilience, grounding, and restorative vitality.",
    video: "Guided clip: Field-to-formula overview showing root harvesting, drying, and powder preparation.",
    color: { primary: "#5d7b39", secondary: "#b3c96f", flower: "#df8a54" }
  },
  {
    id: "neem",
    name: "Neem",
    botanical: "Azadirachta indica",
    commonNames: ["Indian Lilac"],
    systems: ["Ayurveda", "Unani", "Siddha"],
    primarySystem: "Ayurveda",
    region: "Indian subcontinent",
    habitat: "Semi-arid to tropical areas with abundant sunlight",
    uses: ["Skin Care", "Oral Care", "Detox"],
    cultivation: "Needs strong sun and minimal water once established. Best suited for open outdoor spaces.",
    summary: "A classic bitter botanical associated with skin cleansing, oral hygiene, and seasonal purification practices.",
    audio: "Neem is known for its bitter profile and traditional use in skin, dental, and cleansing formulations.",
    video: "Guided clip: Tree parts, leaf processing, and topical preparation practices used in herbal households.",
    color: { primary: "#456a2a", secondary: "#7dac5b", flower: "#d4c67c" }
  },
  {
    id: "amla",
    name: "Amla",
    botanical: "Phyllanthus emblica",
    commonNames: ["Indian Gooseberry"],
    systems: ["Ayurveda", "Unani", "Homeopathy"],
    primarySystem: "Ayurveda",
    region: "Central and South India",
    habitat: "Deciduous belts and cultivated orchards with moderate rainfall",
    uses: ["Immunity", "Digestive Health", "Hair Care"],
    cultivation: "Thrives in sun with deep soil and moderate irrigation. Fruit-bearing trees need seasonal pruning.",
    summary: "A vitamin-rich fruiting plant central to rejuvenative tonics, digestion support, and scalp care traditions.",
    audio: "Amla fruit is prized for rejuvenation, digestive balance, and hair-supportive formulations.",
    video: "Guided clip: Orchard care, fruit collection, and preservation into powders and chyawanprash-like preparations.",
    color: { primary: "#567d2f", secondary: "#9ccf63", flower: "#dfe2a2" }
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    botanical: "Aloe barbadensis Miller",
    commonNames: ["Ghritkumari"],
    systems: ["Ayurveda", "Siddha", "Naturopathy"],
    primarySystem: "Yoga & Naturopathy",
    region: "Arid and semi-arid India",
    habitat: "Dry, sandy soils and sunny terraces",
    uses: ["Skin Care", "Digestive Health", "Cooling"],
    cultivation: "Use coarse, fast-draining soil and avoid waterlogging. Propagate from offsets.",
    summary: "A succulent valued for cooling gel, skin support, and digestive wellness in multiple traditional systems.",
    audio: "Aloe vera gel is widely used for cooling, topical soothing, and digestive support in carefully prepared forms.",
    video: "Guided clip: Safe gel extraction, nursery propagation, and home-garden care.",
    color: { primary: "#4c8f5e", secondary: "#8fd0a2", flower: "#d6b15d" }
  },
  {
    id: "brahmi",
    name: "Brahmi",
    botanical: "Bacopa monnieri",
    commonNames: ["Water Hyssop"],
    systems: ["Ayurveda", "Siddha", "Homeopathy"],
    primarySystem: "Ayurveda",
    region: "Wetlands across India",
    habitat: "Moist, marshy soil near ponds and irrigation channels",
    uses: ["Memory", "Focus", "Stress Relief"],
    cultivation: "Keep soil consistently moist and provide bright light. Excellent for shallow containers.",
    summary: "A creeping herb linked to concentration, memory support, and cooling calmness for the nervous system.",
    audio: "Brahmi is traditionally associated with memory, focus, and cooling support for mental overexertion.",
    video: "Guided clip: Wetland growth habit, stem propagation, and herbal oil preparation notes.",
    color: { primary: "#4e833f", secondary: "#92cf86", flower: "#f5f1d0" }
  },
  {
    id: "giloy",
    name: "Giloy",
    botanical: "Tinospora cordifolia",
    commonNames: ["Guduchi", "Amrita"],
    systems: ["Ayurveda", "Siddha"],
    primarySystem: "Ayurveda",
    region: "Tropical India",
    habitat: "Climbing over trees in moist deciduous and mixed forests",
    uses: ["Immunity", "Fever Care", "Detox"],
    cultivation: "Train vine cuttings on trellises or tree supports and keep soil moderately moist.",
    summary: "A climbing rasayana vine used in immune-supportive and restorative traditional preparations.",
    audio: "Giloy stems are valued in traditional practice for rejuvenative and immune-supportive applications.",
    video: "Guided clip: Vine identification, stem cutting harvest, and decoction basics.",
    color: { primary: "#58793d", secondary: "#a2ca6d", flower: "#d1d59a" }
  },
  {
    id: "turmeric",
    name: "Turmeric",
    botanical: "Curcuma longa",
    commonNames: ["Haldi"],
    systems: ["Ayurveda", "Unani", "Siddha"],
    primarySystem: "Ayurveda",
    region: "South Asia",
    habitat: "Warm humid cultivation fields with rich loamy soil",
    uses: ["Inflammation", "Skin Care", "Digestive Health"],
    cultivation: "Plant rhizomes before monsoon in fertile soil. Harvest when leaves yellow and dry.",
    summary: "A golden rhizome deeply woven into digestive, skin, wound-care, and inflammation-support traditions.",
    audio: "Turmeric rhizome is one of the most recognized herbal ingredients for skin, digestion, and inflammatory balance.",
    video: "Guided clip: Rhizome planting, curing, and drying from farm to kitchen pharmacy.",
    color: { primary: "#5a7e29", secondary: "#9ecc63", flower: "#e1a84c" }
  },
  {
    id: "shatavari",
    name: "Shatavari",
    botanical: "Asparagus racemosus",
    commonNames: ["Wild Asparagus"],
    systems: ["Ayurveda", "Siddha"],
    primarySystem: "Ayurveda",
    region: "Foothills and forest fringes",
    habitat: "Tropical forest edges and shaded, well-drained beds",
    uses: ["Women's Health", "Cooling", "Vitality"],
    cultivation: "Needs semi-shade, loose soil, and patient root development over multiple seasons.",
    summary: "A nourishing climbing herb with tuberous roots valued for cooling and restorative women's wellness support.",
    audio: "Shatavari is traditionally used as a nourishing and cooling herb with broad restorative applications.",
    video: "Guided clip: Root systems, shade-loving growth, and traditional drying methods.",
    color: { primary: "#47713d", secondary: "#9cc48d", flower: "#f0e1b0" }
  },
  {
    id: "vasaka",
    name: "Vasaka",
    botanical: "Justicia adhatoda",
    commonNames: ["Malabar Nut", "Adulsa"],
    systems: ["Ayurveda", "Unani", "Homeopathy"],
    primarySystem: "Unani",
    region: "Plains and lower hills of India",
    habitat: "Shrubby hedges and open slopes with good drainage",
    uses: ["Respiratory", "Cough Care", "Immunity"],
    cultivation: "Grow from stem cuttings in sun to partial shade and prune lightly for branching.",
    summary: "An evergreen shrub widely noted for respiratory support and cough-focused traditional preparations.",
    audio: "Vasaka leaves are traditionally included in respiratory and cough-supportive herbal practices.",
    video: "Guided clip: Leaf identification, hedge cultivation, and syrup-style herbal preparations.",
    color: { primary: "#457640", secondary: "#7fc382", flower: "#f2efde" }
  }
];

const tours = [
  {
    id: "immunity",
    title: "Immunity Walk",
    description: "Trace strengthening botanicals like Tulsi, Amla, and Giloy through household and classical usage.",
    filter: "Immunity"
  },
  {
    id: "digestive",
    title: "Digestive Harmony Trail",
    description: "Explore cooling, bitter, and digestive-support herbs used in daily wellness and seasonal balancing.",
    filter: "Digestive Health"
  },
  {
    id: "skin",
    title: "Skin & Radiance Path",
    description: "Move through Neem, Aloe Vera, and Turmeric to study topical care, purification, and soothing traditions.",
    filter: "Skin Care"
  },
  {
    id: "respiratory",
    title: "Respiratory Relief Route",
    description: "Focus on Tulsi, Vasaka, and other botanicals associated with breathing comfort and cough care.",
    filter: "Respiratory"
  }
];

const storageKeys = {
  bookmarks: "vana-jyoti-bookmarks",
  notes: "vana-jyoti-notes"
};

const state = {
  bookmarks: JSON.parse(localStorage.getItem(storageKeys.bookmarks) || "[]"),
  notes: JSON.parse(localStorage.getItem(storageKeys.notes) || "{}")
};

let selectedPlantId = null;
let spotlightIndex = 0;

const page = document.body.dataset.page || "";

function $(id) {
  return document.getElementById(id);
}

function uniqueValues(key) {
  return [...new Set(plants.flatMap((plant) => plant[key]))].sort();
}

function getPlantById(id) {
  return plants.find((plant) => plant.id === id);
}

function applyPlantTheme(target, plant) {
  if (!target || !plant) {
    return;
  }
  target.style.setProperty("--card-primary", plant.color.primary);
  target.style.setProperty("--card-secondary", plant.color.secondary);
}

function applyViewerTheme(plant) {
  const plant3d = $("plant-3d");
  const spotlightName = $("spotlight-name");
  if (!plant3d || !spotlightName || !plant) {
    return;
  }

  plant3d.style.setProperty("--plant-primary", plant.color.primary);
  plant3d.style.setProperty("--plant-secondary", plant.color.secondary);
  plant3d.style.setProperty("--plant-flower", plant.color.flower);
  spotlightName.textContent = plant.name;
}

function updateNav() {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("active");
    }
  });
}

function updateCounters() {
  const bookmarkTotal = $("bookmark-total");
  const notesTotal = $("notes-total");
  const plantCount = $("plant-count");

  if (bookmarkTotal) {
    bookmarkTotal.textContent = state.bookmarks.length.toString();
  }
  if (notesTotal) {
    notesTotal.textContent = Object.values(state.notes).filter((value) => value.trim()).length.toString();
  }
  if (plantCount) {
    plantCount.textContent = plants.length.toString();
  }
}

function saveState() {
  localStorage.setItem(storageKeys.bookmarks, JSON.stringify(state.bookmarks));
  localStorage.setItem(storageKeys.notes, JSON.stringify(state.notes));
  updateCounters();
}

function toggleBookmark(plantId) {
  if (state.bookmarks.includes(plantId)) {
    state.bookmarks = state.bookmarks.filter((item) => item !== plantId);
  } else {
    state.bookmarks = [...state.bookmarks, plantId];
  }
  saveState();
}

function createPlantCard(plant, { onOpen, withBookmark = true } = {}) {
  const template = $("plant-card-template");
  if (!template) {
    return null;
  }

  const card = template.content.firstElementChild.cloneNode(true);
  const bookmarkButton = card.querySelector(".bookmark-chip");
  const art = card.querySelector(".plant-art");

  card.dataset.plantId = plant.id;
  if (selectedPlantId === plant.id) {
    card.classList.add("active");
  }

  card.querySelector(".plant-system").textContent = plant.primarySystem;
  card.querySelector("h3").textContent = plant.name;
  card.querySelector(".botanical-name").textContent = plant.botanical;
  card.querySelector(".plant-summary").textContent = plant.summary;
  applyPlantTheme(art, plant);

  plant.uses.slice(0, 3).forEach((use) => {
    const tag = document.createElement("span");
    tag.textContent = use;
    card.querySelector(".tag-row").appendChild(tag);
  });

  if (!withBookmark) {
    bookmarkButton.remove();
  } else {
    if (state.bookmarks.includes(plant.id)) {
      bookmarkButton.classList.add("active");
    }
    bookmarkButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleBookmark(plant.id);
      initPage();
    });
  }

  card.addEventListener("click", () => {
    if (onOpen) {
      onOpen(plant.id);
    } else {
      window.location.href = `plants.html#${plant.id}`;
    }
  });

  return card;
}

function renderTours() {
  const tourGrid = $("tour-grid");
  if (!tourGrid) {
    return;
  }

  tourGrid.innerHTML = "";
  tours.forEach((tour) => {
    const card = document.createElement("article");
    card.className = "tour-card";
    card.innerHTML = `
      <div>
        <p class="eyebrow">Guided Theme</p>
        <h3>${tour.title}</h3>
        <p>${tour.description}</p>
      </div>
      <a class="button secondary" href="plants.html?use=${encodeURIComponent(tour.filter)}">Open Tour</a>
    `;
    tourGrid.appendChild(card);
  });
}

function renderPlantDetail(plantId) {
  const plant = getPlantById(plantId);
  const detailPlaceholder = $("detail-placeholder");
  const detailContent = $("detail-content");
  const detailCopy = $("detail-copy");
  const detailIllustration = $("detail-illustration");
  const noteInput = $("note-input");

  if (!plant || !detailPlaceholder || !detailContent || !detailCopy || !detailIllustration || !noteInput) {
    return;
  }

  selectedPlantId = plantId;
  detailPlaceholder.classList.add("hidden");
  detailContent.classList.remove("hidden");
  detailCopy.innerHTML = `
    <p class="eyebrow">${plant.primarySystem} Spotlight</p>
    <h2>${plant.name}</h2>
    <p><em>${plant.botanical}</em> | Common names: ${plant.commonNames.join(", ")}</p>
    <div class="detail-tags">
      ${plant.systems.map((system) => `<span>${system}</span>`).join("")}
      ${plant.uses.map((use) => `<span>${use}</span>`).join("")}
    </div>
    <div class="detail-meta">
      <article>
        <strong>Habitat</strong>
        <p>${plant.habitat}</p>
      </article>
      <article>
        <strong>Region</strong>
        <p>${plant.region}</p>
      </article>
    </div>
    <div class="detail-block">
      <strong>Medicinal Significance</strong>
      <p>${plant.summary}</p>
    </div>
    <div class="detail-block">
      <strong>Cultivation Method</strong>
      <p>${plant.cultivation}</p>
    </div>
    <div class="detail-block">
      <strong>Multimedia Lesson</strong>
      <p>${plant.video}</p>
    </div>
  `;

  detailIllustration.innerHTML = "";
  applyPlantTheme(detailIllustration, plant);
  noteInput.value = state.notes[plant.id] || "";
}

function renderPlantsPage() {
  const plantGrid = $("plant-grid");
  const searchInput = $("search-input");
  const systemFilter = $("system-filter");
  const useFilter = $("use-filter");
  const regionFilter = $("region-filter");
  const favouriteFilter = $("favourite-filter");
  const resultsCount = $("results-count");
  const clearFiltersButton = $("clear-filters");

  if (!plantGrid || !searchInput || !systemFilter || !useFilter || !regionFilter || !favouriteFilter || !resultsCount) {
    return;
  }

  if (!systemFilter.dataset.ready) {
    uniqueValues("systems").forEach((value) => systemFilter.add(new Option(value, value)));
    uniqueValues("uses").forEach((value) => useFilter.add(new Option(value, value)));
    [...new Set(plants.map((plant) => plant.region))].sort().forEach((value) => regionFilter.add(new Option(value, value)));
    systemFilter.dataset.ready = "true";
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("use")) {
    useFilter.value = params.get("use");
  }

  const render = () => {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedSystem = systemFilter.value;
    const selectedUse = useFilter.value;
    const selectedRegion = regionFilter.value;
    const favouritesOnly = favouriteFilter.checked;

    const filteredPlants = plants.filter((plant) => {
      const searchableFields = [
        plant.name,
        plant.botanical,
        plant.region,
        plant.habitat,
        plant.summary,
        ...plant.commonNames,
        ...plant.systems,
        ...plant.uses
      ].join(" ").toLowerCase();

      return searchableFields.includes(searchTerm)
        && (selectedSystem === "all" || plant.systems.includes(selectedSystem))
        && (selectedUse === "all" || plant.uses.includes(selectedUse))
        && (selectedRegion === "all" || plant.region === selectedRegion)
        && (!favouritesOnly || state.bookmarks.includes(plant.id));
    });

    plantGrid.innerHTML = "";
    resultsCount.textContent = `${filteredPlants.length} plants visible`;

    filteredPlants.forEach((plant) => {
      const card = createPlantCard(plant, { onOpen: renderPlantDetail });
      if (card) {
        plantGrid.appendChild(card);
      }
    });

    if (!filteredPlants.length) {
      plantGrid.innerHTML = `
        <article class="plant-card">
          <div class="plant-card-body">
            <p class="eyebrow">No Match</p>
            <h3>No plants fit the current filters.</h3>
            <p class="plant-summary">Try clearing filters or searching with a broader healing term like immunity, skin, or respiratory.</p>
          </div>
        </article>
      `;
      selectedPlantId = null;
    }

    const hashPlantId = window.location.hash.replace("#", "");
    const initialPlant = getPlantById(hashPlantId) || filteredPlants[0];
    if (initialPlant) {
      renderPlantDetail(initialPlant.id);
    }
  };

  searchInput.oninput = render;
  systemFilter.onchange = render;
  useFilter.onchange = render;
  regionFilter.onchange = render;
  favouriteFilter.onchange = render;
  clearFiltersButton.onclick = () => {
    searchInput.value = "";
    systemFilter.value = "all";
    useFilter.value = "all";
    regionFilter.value = "all";
    favouriteFilter.checked = false;
    render();
  };

  const speakButton = $("speak-button");
  const shareButton = $("share-button");
  const saveNoteButton = $("save-note");
  const noteInput = $("note-input");

  speakButton.onclick = () => {
    const plant = getPlantById(selectedPlantId);
    if (!plant || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${plant.name}. ${plant.audio} Habitat: ${plant.habitat}`);
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  shareButton.onclick = async () => {
    const plant = getPlantById(selectedPlantId);
    if (!plant) {
      return;
    }
    const payload = {
      title: `${plant.name} | Vana Jyoti`,
      text: `${plant.name} (${plant.botanical}) - ${plant.summary}`,
      url: `${window.location.href.split("#")[0].split("?")[0]}#${plant.id}`
    };

    try {
      if (navigator.share) {
        await navigator.share(payload);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${payload.title}\n${payload.text}\n${payload.url}`);
        alert("Plant details copied to clipboard.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  saveNoteButton.onclick = () => {
    if (!selectedPlantId) {
      return;
    }
    state.notes[selectedPlantId] = noteInput.value;
    saveState();
  };

  window.onhashchange = render;
  render();
}

function renderJournalPage() {
  const notesList = $("notes-list");
  const bookmarkGrid = $("bookmark-grid");

  if (!notesList || !bookmarkGrid) {
    return;
  }

  notesList.innerHTML = "";
  bookmarkGrid.innerHTML = "";

  const notedPlants = plants.filter((plant) => (state.notes[plant.id] || "").trim());
  if (!notedPlants.length) {
    notesList.innerHTML = `
      <article class="note-card">
        <h3>No notes saved yet</h3>
        <p>Open the Plants page, select a medicinal plant, and save your observations here.</p>
      </article>
    `;
  } else {
    notedPlants.forEach((plant) => {
      const card = document.createElement("article");
      card.className = "note-card";
      card.innerHTML = `
        <p class="eyebrow">${plant.primarySystem}</p>
        <h3>${plant.name}</h3>
        <p>${state.notes[plant.id]}</p>
        <a class="button tertiary" href="plants.html#${plant.id}">Open Plant Profile</a>
      `;
      notesList.appendChild(card);
    });
  }

  const bookmarkedPlants = plants.filter((plant) => state.bookmarks.includes(plant.id));
  if (!bookmarkedPlants.length) {
    bookmarkGrid.innerHTML = `
      <article class="plant-card">
        <div class="plant-card-body">
          <p class="eyebrow">No Bookmarks</p>
          <h3>Your favourites will appear here.</h3>
          <p class="plant-summary">Use the star icon on the Plants page to build your study shortlist.</p>
        </div>
      </article>
    `;
  } else {
    bookmarkedPlants.forEach((plant) => {
      const card = createPlantCard(plant);
      if (card) {
        bookmarkGrid.appendChild(card);
      }
    });
  }
}

function initHomePage() {
  const rotateRange = $("rotate-range");
  const shuffleSpotlightButton = $("shuffle-spotlight");
  const startPlant = plants[0];

  if (!rotateRange || !shuffleSpotlightButton) {
    return;
  }

  applyViewerTheme(startPlant);
  rotateRange.oninput = () => {
    const plant3d = $("plant-3d");
    plant3d.style.transform = `rotateY(${Number(rotateRange.value)}deg) rotateX(5deg)`;
  };
  rotateRange.dispatchEvent(new Event("input"));

  shuffleSpotlightButton.onclick = () => {
    spotlightIndex = (spotlightIndex + 1) % plants.length;
    applyViewerTheme(plants[spotlightIndex]);
  };
}

function initPage() {
  updateNav();
  updateCounters();
  renderTours();

  if (page === "home") {
    initHomePage();
  }

  if (page === "plants") {
    renderPlantsPage();
  }

  if (page === "journal") {
    renderJournalPage();
  }
}

initPage();
