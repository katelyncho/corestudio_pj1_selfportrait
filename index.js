// most of this Javascript are AI generated then modified.
// I feel bad because I really don't like doing this, but I was not smart enough to write this by myself..especially in a short amount of time
// I am trying to learn from the written code though.

const imgByKey = {
  Art: "img/art.png",
  Design: "img/design.png",
  Drawing: "img/drawing.png",
  "Anime Drawing": "img/anime drawing.png",
  "Comic Book Genres": "img/comic book genres.png",
  Sculpture: "img/sculpture.png",
  "Paper Art": "img/paper art.png",
  "Character Illustration": "img/character illustration.png",
  Illustration: "img/illustration.png",
  "Interactive Art": "img/interactive art.png",
  "Fashion Design": "img/fashion design.png",
  "Interior Design": "img/interior design.png",
  "Home Decor": "img/home decor.png",
  "Chinese Lanterns": "img/chinese lanterns.png",
  "DIY Projects": "img/DIY peojects.png",
  "Women's Fashion": "img/women's fashion.png",
  "Gothic Dress": "img/gothic dress.png",
  "Digital Art": "img/digital art.png",
  "Conceptual Art": "img/conceptual art.png",
  "Contemporary Art": "img/contemporary art.png",
  Gaming: "img/gaming.png",
  "Global Hairstyles": "img/global hairstyles.png",
  "Paper Dress": "img/paper dress.png",
  "Tattoo Illustration": "img/tattoo illustration.png",
  "Ceramic Art": "img/ceramic art.png",
  "Painting Style": "img/painting style.png",
  "Recycled Book": "img/recycled book.png",
  "Environmental Art": "img/environmental art.png",
  "Cardboard Art": "img/cardboard art.png",
  "Paper Model": "img/paper model.png",
  "Men's Style": "img/men's style.png",
  "Fashion Photography": "img/fashion photography.png",
  "Paper Art": "img/paper art.png",
  "Body Shape Drawing": "img/body shape drawing.png",
  "People Drawing": "img/people drawing.png",
  "3D Shape": "img/3d shape.png",

  // --- non-art sources ---
  "Cabinet of Curiosities": "img/cabinet of curiosities.png",
  "House Plants": "img/house plants.png",
  "Korean History": "img/korean history.png",
  Education: "img/education.png",
  "Chinese History": "img/chinese history.png",
  "Physical Science": "img/physical science.png",
  "Art Education": "img/art education.png",
  "Ancient Artifacts": "img/ancient artifact.png",
  Alchemy: "img/alchemy.png",
  "Storage and Organization": "img/storage and organization.png",
  "Fashion Photography": "img/fashion photography.png",
  "Portrait Photography": "img/portrait photography.png",
};

const PLACEHOLDER = "img/placeholder.png";

function candidatePathsFor(key) {
  const candidates = [];
  if (imgByKey[key]) candidates.push(imgByKey[key]);

  const raw = key;
  const lower = key.toLowerCase();
  candidates.push(`img/${lower}.png`);
  candidates.push(`img/${raw}.png`);
  const slug = lower.replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  candidates.push(`img/${slug}.png`);
  const noApos = lower.replace(/["'’]/g, "").replace(/\s+/g, " ").trim();
  candidates.push(`img/${noApos}.png`);

  const seen = new Set();
  return candidates
    .map((p) => encodeURI(p))
    .filter((p) => {
      if (seen.has(p)) return false;
      seen.add(p);
      return true;
    });
}

function createImgForKey(key, { draggable = false, type = null } = {}) {
  const img = document.createElement("img");
  img.alt = key;
  if (draggable) img.draggable = true;
  if (draggable && type != null) img.dataset.type = type;
  if (draggable) img.dataset.key = key;

  const candidates = candidatePathsFor(key);
  let i = 0;
  function tryNext() {
    if (i >= candidates.length) {
      img.src = PLACEHOLDER;
      console.warn(
        `Image not found for key: ${key}. Falling back to placeholder. Tried:`,
        candidates
      );
      return;
    }
    img.src = candidates[i++];
  }

  img.addEventListener("error", () => {
    if (img.src && img.src.indexOf(PLACEHOLDER) !== -1) return;
    tryNext();
  });

  tryNext();
  return img;
}

const artKeywords = [
  "Art",
  "Design",
  "Drawing",
  "Anime Drawing",
  "Comic Book Genres",
  "Sculpture",
  "Paper Art",
  "Men's Style",
  "Portrait Photography",
  "Disney",
  "Character Illustration",
  "Illustration",
  "Interactive Art",
  "Global Hairstyles",
  "Fashion Photography",
  "Home Decor",
  "Cardboard Art",
  "Icon Illustration",
  "Product Design",
  "Conceptual Art",
  "Architecture Illustration",
  "Typography",
  "Paper Dress",
  "Asian Fashion",
  "Body Shape Drawing",
  "Paper Model",
  "People Drawing",
  "Tattoo Illustration",
  "Recycled Book",
  "3D Shape",
  "Gothic Dress",
  "Women's Fashion",
  "Chinese Lanterns",
  "Environmental Art",
  "Digital Art",
  "Painting Style",
  "Ceramic Art",
  "Women's Shoes",
  "Interior Design",
  "DIY Projects",
  "Fashion Design",
  "Contemporary Art",
];

const nonArtKeywords = [
  "Cabinet of Curiosities",
  "House Plants",
  "Korean History",
  "Education",
  "Chinese History",
  "Physical Science",
  "Art Education",
  "Ancient Artifacts",
  "Alchemy",
  "Gaming",
  "Storage and Organization",
];

const mapping = {
  "Cabinet of Curiosities|Art": "Conceptual Art",
  "Cabinet of Curiosities|Illustration": "Architecture Illustration",
  "Cabinet of Curiosities|Sculpture": "Interactive Art",
  "Cabinet of Curiosities|Paper Art": "Recycled Book",

  "House Plants|Interior Design": "Home Decor",
  "House Plants|Environmental Art": "Home Decor",
  "House Plants|Home Decor": "Interior Design",
  "House Plants|Art": "Environmental Art",
  "House Plants|Drawing": "Environmental Art",

  "Korean History|Body Shape Drawing": "People Drawing",
  "Korean History|People Drawing": "Body Shape Drawing",
  "Korean History|Fashion Design": "Asian Fashion",
  "Korean History|Women's Fashion": "Character Illustration",
  "Korean History|Men's Style": "Character Illustration",

  "Education|Digital Art": "Conceptual Art",
  "Education|Interactive Art": "Contemporary Art",

  "Chinese History|Ceramic Art": "Ancient Artifacts",
  "Chinese History|Product Design": "Ancient Artifacts",
  "Chinese History|Paper Art": "Chinese Lanterns",
  "Chinese History|Chinese Lanterns": "Paper Art",
  "Chinese History|Body Shape Drawing": "People Drawing",
  "Chinese History|People Drawing": "Body Shape Drawing",
  "Chinese History|Fashion Design": "Asian Fashion",
  "Chinese History|Women's Fashion": "Character Illustration",
  "Chinese History|Men's Style": "Character Illustration",

  "Physical Science|Art": "Conceptual Art",
  "Physical Science|3D Shape": "Digital Art",
  "Physical Science|Contemporary Art": "Interactive Art",
  "Physical Science|Product Design": "Interactive Art",

  "Art Education|Conceptual Art": "Contemporary Art",
  "Art Education|Interactive Art": "Gaming",
  "Art Education|Typography": "Graphic Design",
  "Art Education|Conceptual Art": "Contemporary Art",
  "Art Education|Graphic Design": "Icon Illustration",
  "Art Education|Character Illustration": "Anime Drawing",
  "Art Education|Drawing": "Illustration",
  "Art Education|Illustration": "Painting Style",

  "Ancient Artifacts|Product Design": "Fashion Design",
  "Ancient Artifacts|Illustration": "Tattoo Illustration",
  "Ancient Artifacts|Fashion Design": "Gothic Dress",
  "Ancient Artifacts|Women's Fashion": "Gothic Dress",

  "Alchemy|Illustration": "Tattoo Illustration",
  "Alchemy|Drawing": "Tattoo Illustration",

  "Gaming|Character Illustration": "Anime Drawing",
  "Gaming|Architecture Illustration": "Interior Design",
  "Gaming|People Drawing": "Character Illustration",
  "Gaming|Art": "Character Illustration",
  "Gaming|Comic Book Genres": "Character Illustration",

  "Storage and Organization|Cardboard Art": "Paper Model",
  "Storage and Organization|Paper Model": "Sculpture",
};

function imgFor(key) {
  return imgByKey[key] || PLACEHOLDER;
}

function renderGrid(containerEl, keywords, type) {
  containerEl.innerHTML = "";
  keywords.forEach((key) => {
    const card = document.createElement("div");
    card.className = "card";
    card.draggable = true;
    card.dataset.key = key;
    if (type != null) card.dataset.type = type;
    card.addEventListener("dragstart", onDragStart);

    const img = createImgForKey(key, { draggable: true, type });
    img.addEventListener("dragstart", onDragStart);
    const cap = document.createElement("div");
    cap.className = "label";
    cap.textContent = key;
    card.appendChild(img);
    card.appendChild(cap);
    containerEl.appendChild(card);
  });
}

function onDragStart(e) {
  const src = e.currentTarget || e.target;
  const key = src && src.dataset ? src.dataset.key : undefined;
  const type = src && src.dataset ? src.dataset.type : undefined;
  try {
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "copy";
      e.dataTransfer.setData("text/plain", JSON.stringify({ key, type }));
      e.dataTransfer.setData("text/html", key || "");
    }
    const imgEl = (src.querySelector && src.querySelector("img")) || src;
    if (e.dataTransfer && imgEl && imgEl instanceof HTMLElement) {
      const w = imgEl.width || 32;
      const h = imgEl.height || 32;
      e.dataTransfer.setDragImage(imgEl, Math.floor(w / 2), Math.floor(h / 2));
    }
  } catch (err) {
    console.warn("dragstart setData failed", err);
  }
  console.log("dragstart", {
    key,
    type,
    types: e.dataTransfer && e.dataTransfer.types,
  });
}

let dropItems = [];
const dropzone = document.getElementById("dropzone");
const slot = document.getElementById("slot");
const msg = document.getElementById("msg");
const results = document.getElementById("results");

dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
  dropzone.classList.add("active");
});
dropzone.addEventListener("dragleave", () =>
  dropzone.classList.remove("active")
);
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("active");
  if (dropItems.length >= 2) return;
  let data = null;
  try {
    const raw =
      e.dataTransfer &&
      e.dataTransfer.getData &&
      e.dataTransfer.getData("text/plain");
    if (raw) data = JSON.parse(raw);
  } catch (err) {
    try {
      const alt =
        (e.dataTransfer &&
          e.dataTransfer.getData &&
          (e.dataTransfer.getData("text/html") ||
            e.dataTransfer.getData("text/plain"))) ||
        "";
      if (alt) data = { key: alt, type: undefined };
    } catch (err2) {
      console.warn("drop: unable to read dataTransfer contents", err2);
    }
  }
  if (!data || !data.key) {
    console.warn("drop: no valid drag data", { data });
    return;
  }
  if (dropItems.some((d) => d.key === data.key && d.type === data.type)) return;
  dropItems.push(data);
  const mini = document.createElement("div");
  mini.className = "card mini";
  const img = createImgForKey(data.key);
  img.alt = data.key;
  const cap = document.createElement("div");
  cap.className = "label";
  cap.textContent = data.key;
  mini.appendChild(img);
  mini.appendChild(cap);
  slot.appendChild(mini);
});

function setMsg(t, ok = false) {
  msg.style.color = ok ? "#065f46" : "#b00";
  msg.textContent = t;
}

document.getElementById("mergeBtn").addEventListener("click", () => {
  setMsg("");
  if (dropItems.length !== 2) {
    setMsg("Drop 2 items from each category.");
    return;
  }
  const a = dropItems.find((d) => nonArtKeywords.includes(d.key));
  const b = dropItems.find((d) => artKeywords.includes(d.key));
  if (!a || !b) {
    setMsg("Need 1 art and 1 non-art.");
    return;
  }
  const key = `${a.key}|${b.key}`;
  const result = mapping[key];
  if (!result) {
    setMsg("No mapping for this pair.");
    return;
  }

  const card = document.createElement("div");
  card.className = "card";
  const img = createImgForKey(result);
  img.alt = result;
  const cap = document.createElement("div");
  cap.className = "label";
  cap.textContent = result;
  card.appendChild(img);
  card.appendChild(cap);
  results.appendChild(card);

  dropItems = [];
  slot.innerHTML = "";
});

renderGrid(document.getElementById("artGrid"), artKeywords, "art");
renderGrid(document.getElementById("nonArtGrid"), nonArtKeywords, "nonart");
