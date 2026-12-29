/* Omni Studio — Mobile AI Video Maker (Gemini Omni 1.2 Flash) */

const API_BASE = "https://generativelanguage.googleapis.com/v1beta/interactions";
const VIDEO_MODEL = "gemini-omni-1.2-flash";
const PROMPT_MODEL = "gemini-helium";
const KEY_STORAGE = "omni_studio_gemini_api_key";
const LANG_STORAGE = "omni_studio_lang";

const I18N = {
  hi: {
    subtitle: "Gemini Omni 1.2 Flash",
    addKey: "API Key",
    keyReady: "Connected",
    installTitle: "फोन में App इंस्टॉल करें",
    installDesc: "Home screen से एक टैप में खोलें",
    installBtn: "Install",
    tabCreate: "बनाएँ",
    tabLibrary: "लाइब्रेरी",
    modeText: "Text → Video",
    modeImage: "Photo → Video",
    promptLabel: "वीडियो का idea लिखें",
    polishBtn: "AI से बेहतर बनाएँ",
    promptPlaceholder: "उदाहरण: बारिश में भीगती मुंबई की सड़क, निऑन लाइट्स, सिनेमाई ड्रोन शॉट और हल्की लो-फाई म्यूज़िक...",
    clear: "Clear",
    framesLabel: "फ़ोटो चुनें (Gallery / Camera)",
    framesHint: "Start + Optional End",
    startFrame: "Start Photo",
    endFrame: "End Photo (Optional)",
    twoFrameCap: "Start और End दोनों फ़ोटो चुनने पर अधिकतम अवधि 10 सेकंड होती है।",
    ratioLabel: "Aspect Ratio",
    resLabel: "Quality",
    durLabel: "Duration",
    generatingTitle: "AI वीडियो बन रहा है...",
    generatingDesc: "आमतौर पर 20–90 सेकंड लगते हैं।",
    cancel: "Cancel",
    errorTitle: "वीडियो नहीं बन पाया",
    resultLabel: "आपका AI वीडियो तैयार है",
    download: "Download",
    share: "Share",
    followupLabel: "इसी वीडियो को बदलें या बढ़ाएँ",
    followupPlaceholder: "जैसे: बारिश जोड़ दें / इसे 5s आगे बढ़ाएँ",
    applyBtn: "Apply",
    emptyTitle: "अभी कोई वीडियो सेव नहीं है",
    emptyDesc: "जो भी वीडियो आप बनाएँगे, वे आपके फोन के browser में यहाँ सेव रहेंगे।",
    generateBtn: "Generate AI Video",
    keyModalTitle: "Gemini API Key सेट करें",
    keyModalDesc: "आपकी API key सिर्फ़ आपके फोन के browser (localStorage) में सेव रहती है और सीधे Google Gemini API से जुड़ती है।",
    show: "Show",
    hide: "Hide",
    getKeyLink: "Google AI Studio से API key लें ↗",
    removeKey: "Remove",
    saveKey: "Save Key",
    billingNote: "नोट: gemini-omni-1.2-flash वीडियो जनरेशन के लिए Gemini API paid quota/billing वाली key आवश्यक हो सकती है।",
    toastNeedKey: "पहले अपनी Gemini API Key सेव करें।",
    toastKeySaved: "API Key सेव हो गई!",
    toastKeyRemoved: "API Key हटा दी गई।",
    toastNeedPrompt: "कृपया वीडियो के लिए कुछ लिखें।",
    toastNeedImage: "Photo → Video मोड में Start Photo चुनें।",
    toastPolished: "Prompt बेहतर बन गया!",
    toastCancelled: "जनरेशन रोक दिया गया।",
    toastDownloaded: "वीडियो डाउनलोड हो गया!",
    toastShared: "Share sheet खुल गई।",
    toastDeleted: "वीडियो डिलीट हो गया।",
    deleteBtn: "Delete",
    useBtn: "Edit"
  },
  en: {
    subtitle: "Gemini Omni 1.2 Flash",
    addKey: "API Key",
    keyReady: "Connected",
    installTitle: "Install on Android",
    installDesc: "Launch in one tap from your Home screen",
    installBtn: "Install",
    tabCreate: "Create",
    tabLibrary: "Library",
    modeText: "Text → Video",
    modeImage: "Photo → Video",
    promptLabel: "Describe your video",
    polishBtn: "Polish with AI",
    promptPlaceholder: "Example: Rainy Mumbai street at night with neon reflections, smooth drone shot and soft lo-fi music...",
    clear: "Clear",
    framesLabel: "Pick Photos (Gallery / Camera)",
    framesHint: "Start + Optional End",
    startFrame: "Start Photo",
    endFrame: "End Photo (Optional)",
    twoFrameCap: "With both Start and End photos, max duration is 10 seconds.",
    ratioLabel: "Aspect Ratio",
    resLabel: "Quality",
    durLabel: "Duration",
    generatingTitle: "Generating AI video...",
    generatingDesc: "Usually takes 20–90 seconds.",
    cancel: "Cancel",
    errorTitle: "Could not generate video",
    resultLabel: "Your AI video is ready",
    download: "Download",
    share: "Share",
    followupLabel: "Edit or extend this video",
    followupPlaceholder: "e.g. Add rain / extend scene by 5s",
    applyBtn: "Apply",
    emptyTitle: "No saved videos yet",
    emptyDesc: "Every video you generate is saved locally in your browser here.",
    generateBtn: "Generate AI Video",
    keyModalTitle: "Set Gemini API Key",
    keyModalDesc: "Your API key stays only in your device browser (localStorage) and talks directly to the Google Gemini API.",
    show: "Show",
    hide: "Hide",
    getKeyLink: "Get an API key from Google AI Studio ↗",
    removeKey: "Remove",
    saveKey: "Save Key",
    billingNote: "Note: Video generation with gemini-omni-1.2-flash may require a Gemini API key with paid quota/billing enabled.",
    toastNeedKey: "Please save your Gemini API key first.",
    toastKeySaved: "API key saved!",
    toastKeyRemoved: "API key removed.",
    toastNeedPrompt: "Please enter a video prompt.",
    toastNeedImage: "Please pick a Start Photo for Photo → Video mode.",
    toastPolished: "Prompt polished!",
    toastCancelled: "Generation cancelled.",
    toastDownloaded: "Video downloaded!",
    toastShared: "Opened share sheet.",
    toastDeleted: "Video deleted.",
    deleteBtn: "Delete",
    useBtn: "Edit"
  }
};

const IDEAS = {
  rainy_street: "A cinematic continuous tracking shot of a rainy Mumbai street at night, glowing neon signs reflecting on wet asphalt, yellow-and-black taxis moving softly through mist, warm street food stall steam, gentle rain sounds and lo-fi ambient beat, no dialogue.",
  coffee_ad: "Macro commercial shot of hot espresso pouring in slow motion into a matte ceramic glass cup on a sunlit wooden cafe table, golden morning sunbeams, delicate steam swirling, crisp cafe ambient sounds, upbeat minimal background music.",
  himalaya: "Sweeping aerial drone shot flying smoothly above misty snow-capped Himalayan peaks at golden sunrise, drifting valley clouds below, warm sunlight catching the ridges, majestic calm cinematic orchestral underscore, no dialogue.",
  cyberpunk: "Low-angle tracking shot of a sleek futuristic electric sports car speeding across a neon-lit flyover at twilight, light trails reflecting on rain-slicked road, subtle synthwave pulse, dynamic smooth camera movement."
};

const state = {
  lang: localStorage.getItem(LANG_STORAGE) || "hi",
  apiKey: localStorage.getItem(KEY_STORAGE) || "",
  activeTab: "create",
  mode: "text",
  aspectRatio: "9:16",
  resolution: "720p",
  duration: 10,
  firstFrame: null, // { data: base64, mimeType, previewUrl }
  lastFrame: null,
  currentVideo: null, // { blob, url, mimeType, interactionId, prompt, meta }
  abortController: null,
  timerHandle: null,
  deferredPrompt: null,
  db: null
};

// DOM References
const $ = (id) => document.getElementById(id);

const els = {
  langToggle: $("langToggle"),
  apiKeyBtn: $("apiKeyBtn"),
  keyDot: $("keyDot"),
  keyLabel: $("keyLabel"),
  installBanner: $("installBanner"),
  installBtn: $("installBtn"),
  installDismiss: $("installDismiss"),
  tabCreate: $("tabCreate"),
  tabLibrary: $("tabLibrary"),
  libraryCount: $("libraryCount"),
  viewCreate: $("viewCreate"),
  viewLibrary: $("viewLibrary"),
  bottomBar: $("bottomBar"),
  modeText: $("modeText"),
  modeImage: $("modeImage"),
  promptInput: $("promptInput"),
  promptCount: $("promptCount"),
  clearPromptBtn: $("clearPromptBtn"),
  polishBtn: $("polishBtn"),
  ideasRow: $("ideasRow"),
  imageCard: $("imageCard"),
  firstFrameInput: $("firstFrameInput"),
  firstFrameDrop: $("firstFrameDrop"),
  firstFramePreview: $("firstFramePreview"),
  firstFrameImg: $("firstFrameImg"),
  removeFirstFrame: $("removeFirstFrame"),
  lastFrameInput: $("lastFrameInput"),
  lastFrameDrop: $("lastFrameDrop"),
  lastFramePreview: $("lastFramePreview"),
  lastFrameImg: $("lastFrameImg"),
  removeLastFrame: $("removeLastFrame"),
  frameNote: $("frameNote"),
  ratioGroup: $("ratioGroup"),
  resGroup: $("resGroup"),
  durationSlider: $("durationSlider"),
  durationValue: $("durationValue"),
  maxDurLabel: $("maxDurLabel"),
  progressCard: $("progressCard"),
  elapsedTimer: $("elapsedTimer"),
  cancelBtn: $("cancelBtn"),
  errorCard: $("errorCard"),
  errorMessage: $("errorMessage"),
  resultCard: $("resultCard"),
  resultMeta: $("resultMeta"),
  videoFrame: $("videoFrame"),
  resultVideo: $("resultVideo"),
  downloadBtn: $("downloadBtn"),
  shareBtn: $("shareBtn"),
  followupBox: $("followupBox"),
  followupInput: $("followupInput"),
  followupBtn: $("followupBtn"),
  libraryEmpty: $("libraryEmpty"),
  libraryList: $("libraryList"),
  generateBtn: $("generateBtn"),
  keyModal: $("keyModal"),
  closeKeyModal: $("closeKeyModal"),
  apiKeyInput: $("apiKeyInput"),
  toggleKeyVisibility: $("toggleKeyVisibility"),
  clearKeyBtn: $("clearKeyBtn"),
  saveKeyBtn: $("saveKeyBtn"),
  toast: $("toast")
};

// Utilities
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2600);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  els.langToggle.textContent = state.lang === "hi" ? "EN" : "हिं";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const k = node.getAttribute("data-i18n");
    if (k === "addKey") {
      node.textContent = state.apiKey ? t("keyReady") : t("addKey");
    } else {
      node.textContent = t(k);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const k = node.getAttribute("data-i18n-placeholder");
    node.setAttribute("placeholder", t(k));
  });

  els.toggleKeyVisibility.textContent =
    els.apiKeyInput.type === "password" ? t("show") : t("hide");
  renderLibrary();
}

function updateKeyStatusUI() {
  const hasKey = Boolean(state.apiKey.trim());
  els.keyDot.classList.toggle("connected", hasKey);
  els.keyDot.classList.toggle("missing", !hasKey);
  els.keyLabel.textContent = hasKey ? t("keyReady") : t("addKey");
}

function openKeyModal() {
  els.apiKeyInput.value = state.apiKey;
  els.apiKeyInput.type = "password";
  els.toggleKeyVisibility.textContent = t("show");
  els.keyModal.classList.remove("hidden");
}

function closeKeyModal() {
  els.keyModal.classList.add("hidden");
}

function syncDurationBounds() {
  const twoFrames = state.mode === "image" && state.firstFrame && state.lastFrame;
  const maxDur = twoFrames ? 10 : 15;
  els.durationSlider.max = String(maxDur);
  els.maxDurLabel.textContent = `${maxDur}s`;
  els.frameNote.classList.toggle("hidden", !twoFrames);
  if (state.duration > maxDur) {
    state.duration = maxDur;
    els.durationSlider.value = String(maxDur);
    els.durationValue.textContent = `${maxDur}s`;
  }
}

function updatePromptMeta() {
  const len = els.promptInput.value.length;
  els.promptCount.textContent = `${len} / 1200`;
  els.clearPromptBtn.classList.toggle("hidden", len === 0);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function base64ToBlob(base64, mimeType = "video/mp4") {
  const byteChars = atob(base64);
  const chunkSize = 1024 * 64;
  const arrays = [];
  for (let i = 0; i < byteChars.length; i += chunkSize) {
    const slice = byteChars.slice(i, i + chunkSize);
    const bytes = new Uint8Array(slice.length);
    for (let j = 0; j < slice.length; j++) {
      bytes[j] = slice.charCodeAt(j);
    }
    arrays.push(bytes);
  }
  return new Blob(arrays, { type: mimeType });
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const commaIdx = dataUrl.indexOf(",");
      resolve({
        data: commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl,
        mimeType: file.type || "image/jpeg",
        previewUrl: dataUrl
      });
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// IndexedDB for local video library
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("omni-studio-db", 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("videos")) {
        db.createObjectStore("videos", { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveVideoRecord(record) {
  if (!state.db) return;
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction("videos", "readwrite");
    tx.objectStore("videos").put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getAllVideoRecords() {
  if (!state.db) return [];
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction("videos", "readonly");
    const req = tx.objectStore("videos").getAll();
    req.onsuccess = () => {
      const list = req.result || [];
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      resolve(list);
    };
    req.onerror = () => reject(req.error);
  });
}

async function deleteVideoRecord(id) {
  if (!state.db) return;
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction("videos", "readwrite");
    tx.objectStore("videos").delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// Download & Share helpers
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast(t("toastDownloaded"));
}

async function shareBlob(blob, promptText, filename) {
  const file = new File([blob], filename, { type: blob.type || "video/mp4" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: "Omni Studio AI Video",
        text: promptText.slice(0, 120),
        files: [file]
      });
      showToast(t("toastShared"));
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}

// Extract video content from Interactions API REST response
function extractVideoFromResponse(json) {
  const steps = Array.isArray(json?.steps) ? json.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      for (const item of step.content) {
        if (item?.type === "video" && item.data) {
          return {
            data: item.data,
            mimeType: item.mime_type || "video/mp4"
          };
        }
      }
    }
  }
  return null;
}

function extractTextFromResponse(json) {
  const steps = Array.isArray(json?.steps) ? json.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      const texts = step.content
        .filter((item) => item?.type === "text" && item.text)
        .map((item) => item.text);
      if (texts.length) return texts.join(" ").trim();
    }
  }
  return "";
}

async function parseError(res) {
  try {
    const data = await res.json();
    return data?.error?.message || data?.message || `HTTP ${res.status}`;
  } catch {
    return `HTTP ${res.status}: ${res.statusText || "Request failed"}`;
  }
}

// Call Gemini Helium to polish a simple prompt
async function polishPrompt() {
  if (!state.apiKey.trim()) {
    showToast(t("toastNeedKey"));
    openKeyModal();
    return;
  }
  const raw = els.promptInput.value.trim();
  if (!raw) {
    showToast(t("toastNeedPrompt"));
    return;
  }

  els.polishBtn.disabled = true;
  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": state.apiKey.trim()
      },
      body: JSON.stringify({
        model: PROMPT_MODEL,
        input: `Turn this video idea (which may be in Hindi, Hinglish, or English) into ONE concise, vivid cinematic English prompt optimized for AI video generation. Include camera motion, lighting, environment details, and subtle audio/soundscape. Output ONLY the improved prompt text with no quotes or preamble.\n\nIdea: ${raw}`
      })
    });
    if (!res.ok) throw new Error(await parseError(res));
    const json = await res.json();
    const improved = extractTextFromResponse(json);
    if (improved) {
      els.promptInput.value = improved;
      updatePromptMeta();
      showToast(t("toastPolished"));
    }
  } catch (err) {
    showToast(err.message || "Could not polish prompt");
  } finally {
    els.polishBtn.disabled = false;
  }
}

// Generate or follow-up edit/extend video via Gemini Omni 1.2 Flash
async function runVideoGeneration({ promptText, previousInteractionId = null }) {
  if (!state.apiKey.trim()) {
    showToast(t("toastNeedKey"));
    openKeyModal();
    return;
  }
  if (!promptText) {
    showToast(t("toastNeedPrompt"));
    return;
  }
  if (!previousInteractionId && state.mode === "image" && !state.firstFrame) {
    showToast(t("toastNeedImage"));
    return;
  }

  // Build input payload
  let input;
  let effectiveDuration = state.duration;

  if (previousInteractionId) {
    input = promptText;
    effectiveDuration = Math.min(state.duration, 10);
  } else if (state.mode === "image" && state.firstFrame && state.lastFrame) {
    effectiveDuration = Math.min(state.duration, 10);
    input = [
      { type: "image", data: state.firstFrame.data, mime_type: state.firstFrame.mimeType },
      { type: "image", data: state.lastFrame.data, mime_type: state.lastFrame.mimeType },
      {
        type: "text",
        text: `Use the first image as the starting frame and the second image as the final frame, smoothly transitioning between them. ${promptText}`
      }
    ];
  } else if (state.mode === "image" && state.firstFrame) {
    input = [
      { type: "image", data: state.firstFrame.data, mime_type: state.firstFrame.mimeType },
      {
        type: "text",
        text: `Use this image as the starting frame. ${promptText}`
      }
    ];
  } else {
    input = promptText;
  }

  const body = {
    model: VIDEO_MODEL,
    input,
    response_format: {
      type: "video",
      aspect_ratio: state.aspectRatio,
      resolution: state.resolution,
      duration: `${effectiveDuration}s`
    }
  };
  if (previousInteractionId) {
    body.previous_interaction_id = previousInteractionId;
  }

  // UI: show progress
  els.errorCard.classList.add("hidden");
  els.progressCard.classList.remove("hidden");
  els.generateBtn.disabled = true;
  els.followupBtn.disabled = true;

  let elapsed = 0;
  els.elapsedTimer.textContent = "00:00";
  clearInterval(state.timerHandle);
  state.timerHandle = setInterval(() => {
    elapsed += 1;
    els.elapsedTimer.textContent = formatTime(elapsed);
  }, 1000);

  state.abortController = new AbortController();

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": state.apiKey.trim()
      },
      body: JSON.stringify(body),
      signal: state.abortController.signal
    });

    if (!res.ok) {
      throw new Error(await parseError(res));
    }

    const json = await res.json();
    const videoPart = extractVideoFromResponse(json);
    if (!videoPart) {
      throw new Error("The API returned no video output. Check your prompt or API key quota/region.");
    }

    const blob = base64ToBlob(videoPart.data, videoPart.mimeType);
    const metaLabel = `${state.aspectRatio} · ${state.resolution} · ${effectiveDuration}s`;
    const record = {
      id: `vid_${Date.now()}`,
      blob,
      mimeType: videoPart.mimeType,
      interactionId: json.id || null,
      prompt: promptText,
      aspectRatio: state.aspectRatio,
      resolution: state.resolution,
      duration: effectiveDuration,
      meta: metaLabel,
      createdAt: Date.now()
    };

    showResult(record);
    await saveVideoRecord(record);
    await renderLibrary();
    els.resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    if (err?.name === "AbortError") {
      showToast(t("toastCancelled"));
    } else {
      els.errorMessage.textContent = err?.message || "Unknown error occurred.";
      els.errorCard.classList.remove("hidden");
    }
  } finally {
    clearInterval(state.timerHandle);
    state.abortController = null;
    els.progressCard.classList.add("hidden");
    els.generateBtn.disabled = false;
    els.followupBtn.disabled = false;
  }
}

function showResult(record) {
  if (state.currentVideo?.url) {
    URL.revokeObjectURL(state.currentVideo.url);
  }
  const url = URL.createObjectURL(record.blob);
  state.currentVideo = { ...record, url };

  els.resultVideo.src = url;
  els.resultMeta.textContent = record.meta;
  els.videoFrame.classList.toggle("portrait", record.aspectRatio !== "16:9");
  els.videoFrame.classList.toggle("landscape", record.aspectRatio === "16:9");
  els.followupBox.classList.toggle("hidden", !record.interactionId);
  els.followupInput.value = "";
  els.resultCard.classList.remove("hidden");
}

// Render saved videos library
async function renderLibrary() {
  const items = await getAllVideoRecords();
  els.libraryCount.textContent = String(items.length);
  els.libraryCount.classList.toggle("hidden", items.length === 0);
  els.libraryEmpty.classList.toggle("hidden", items.length > 0);
  els.libraryList.innerHTML = "";

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "lib-item";

    const videoUrl = URL.createObjectURL(item.blob);
    const video = document.createElement("video");
    video.src = videoUrl;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";

    const body = document.createElement("div");
    body.className = "lib-body";

    const promptP = document.createElement("p");
    promptP.className = "lib-prompt";
    promptP.textContent = item.prompt;

    const meta = document.createElement("div");
    meta.className = "lib-meta";
    const metaSpan = document.createElement("span");
    metaSpan.textContent = item.meta || "";
    const dateSpan = document.createElement("span");
    dateSpan.textContent = new Date(item.createdAt).toLocaleDateString();
    meta.append(metaSpan, dateSpan);

    const actions = document.createElement("div");
    actions.className = "lib-actions";

    const dlBtn = document.createElement("button");
    dlBtn.type = "button";
    dlBtn.className = "btn-secondary";
    dlBtn.textContent = t("download");
    dlBtn.addEventListener("click", () => downloadBlob(item.blob, `${item.id}.mp4`));

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-secondary";
    editBtn.textContent = t("useBtn");
    editBtn.addEventListener("click", () => {
      switchTab("create");
      els.promptInput.value = item.prompt;
      updatePromptMeta();
      showResult(item);
      els.resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-secondary";
    delBtn.textContent = t("deleteBtn");
    delBtn.addEventListener("click", async () => {
      await deleteVideoRecord(item.id);
      URL.revokeObjectURL(videoUrl);
      showToast(t("toastDeleted"));
      await renderLibrary();
    });

    actions.append(dlBtn, editBtn, delBtn);
    body.append(promptP, meta, actions);
    card.append(video, body);
    els.libraryList.appendChild(card);
  }
}

function switchTab(tab) {
  state.activeTab = tab;
  const isCreate = tab === "create";
  els.tabCreate.classList.toggle("active", isCreate);
  els.tabCreate.setAttribute("aria-selected", String(isCreate));
  els.tabLibrary.classList.toggle("active", !isCreate);
  els.tabLibrary.setAttribute("aria-selected", String(!isCreate));
  els.viewCreate.classList.toggle("hidden", !isCreate);
  els.viewLibrary.classList.toggle("hidden", isCreate);
  els.bottomBar.classList.toggle("hidden", !isCreate);
}

// Event bindings
function bindEvents() {
  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "hi" ? "en" : "hi";
    localStorage.setItem(LANG_STORAGE, state.lang);
    applyLanguage();
  });

  els.apiKeyBtn.addEventListener("click", openKeyModal);
  els.closeKeyModal.addEventListener("click", closeKeyModal);
  els.keyModal.addEventListener("click", (e) => {
    if (e.target === els.keyModal) closeKeyModal();
  });

  els.toggleKeyVisibility.addEventListener("click", () => {
    const show = els.apiKeyInput.type === "password";
    els.apiKeyInput.type = show ? "text" : "password";
    els.toggleKeyVisibility.textContent = show ? t("hide") : t("show");
  });

  els.saveKeyBtn.addEventListener("click", () => {
    const val = els.apiKeyInput.value.trim();
    if (!val) {
      showToast(t("toastNeedKey"));
      return;
    }
    state.apiKey = val;
    localStorage.setItem(KEY_STORAGE, val);
    updateKeyStatusUI();
    closeKeyModal();
    showToast(t("toastKeySaved"));
  });

  els.clearKeyBtn.addEventListener("click", () => {
    state.apiKey = "";
    localStorage.removeItem(KEY_STORAGE);
    els.apiKeyInput.value = "";
    updateKeyStatusUI();
    showToast(t("toastKeyRemoved"));
  });

  els.tabCreate.addEventListener("click", () => switchTab("create"));
  els.tabLibrary.addEventListener("click", () => switchTab("library"));

  els.modeText.addEventListener("click", () => {
    state.mode = "text";
    els.modeText.classList.add("active");
    els.modeImage.classList.remove("active");
    els.imageCard.classList.add("hidden");
    syncDurationBounds();
  });

  els.modeImage.addEventListener("click", () => {
    state.mode = "image";
    els.modeImage.classList.add("active");
    els.modeText.classList.remove("active");
    els.imageCard.classList.remove("hidden");
    syncDurationBounds();
  });

  els.promptInput.addEventListener("input", updatePromptMeta);
  els.clearPromptBtn.addEventListener("click", () => {
    els.promptInput.value = "";
    updatePromptMeta();
    els.promptInput.focus();
  });

  els.polishBtn.addEventListener("click", polishPrompt);

  els.ideasRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".idea-chip");
    if (!btn) return;
    const idea = IDEAS[btn.dataset.idea];
    if (idea) {
      els.promptInput.value = idea;
      updatePromptMeta();
    }
  });

  // Image pickers
  els.firstFrameInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = await readFileAsBase64(file);
    state.firstFrame = img;
    els.firstFrameImg.src = img.previewUrl;
    els.firstFrameDrop.classList.add("hidden");
    els.firstFramePreview.classList.remove("hidden");
    syncDurationBounds();
  });

  els.removeFirstFrame.addEventListener("click", () => {
    state.firstFrame = null;
    els.firstFrameInput.value = "";
    els.firstFramePreview.classList.add("hidden");
    els.firstFrameDrop.classList.remove("hidden");
    syncDurationBounds();
  });

  els.lastFrameInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = await readFileAsBase64(file);
    state.lastFrame = img;
    els.lastFrameImg.src = img.previewUrl;
    els.lastFrameDrop.classList.add("hidden");
    els.lastFramePreview.classList.remove("hidden");
    syncDurationBounds();
  });

  els.removeLastFrame.addEventListener("click", () => {
    state.lastFrame = null;
    els.lastFrameInput.value = "";
    els.lastFramePreview.classList.add("hidden");
    els.lastFrameDrop.classList.remove("hidden");
    syncDurationBounds();
  });

  // Aspect ratio
  els.ratioGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.aspectRatio = btn.dataset.ratio;
    els.ratioGroup.querySelectorAll(".seg-btn").forEach((b) =>
      b.classList.toggle("active", b === btn)
    );
  });

  // Resolution
  els.resGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.resolution = btn.dataset.res;
    els.resGroup.querySelectorAll(".seg-btn").forEach((b) =>
      b.classList.toggle("active", b === btn)
    );
  });

  // Duration
  els.durationSlider.addEventListener("input", () => {
    state.duration = Number(els.durationSlider.value);
    els.durationValue.textContent = `${state.duration}s`;
  });

  // Generate & Cancel
  els.generateBtn.addEventListener("click", () => {
    runVideoGeneration({ promptText: els.promptInput.value.trim() });
  });

  els.cancelBtn.addEventListener("click", () => {
    if (state.abortController) {
      state.abortController.abort();
    }
  });

  // Download & Share
  els.downloadBtn.addEventListener("click", () => {
    if (!state.currentVideo) return;
    downloadBlob(state.currentVideo.blob, `${state.currentVideo.id}.mp4`);
  });

  els.shareBtn.addEventListener("click", () => {
    if (!state.currentVideo) return;
    shareBlob(
      state.currentVideo.blob,
      state.currentVideo.prompt,
      `${state.currentVideo.id}.mp4`
    );
  });

  // Follow-up Edit / Extend
  els.followupBtn.addEventListener("click", () => {
    const txt = els.followupInput.value.trim();
    if (!txt || !state.currentVideo?.interactionId) {
      showToast(t("toastNeedPrompt"));
      return;
    }
    runVideoGeneration({
      promptText: txt,
      previousInteractionId: state.currentVideo.interactionId
    });
  });

  // PWA Install Prompt
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    els.installBanner.classList.remove("hidden");
  });

  els.installBtn.addEventListener("click", async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    els.installBanner.classList.add("hidden");
  });

  els.installDismiss.addEventListener("click", () => {
    els.installBanner.classList.add("hidden");
  });
}

// Init
async function init() {
  bindEvents();
  updateKeyStatusUI();
  updatePromptMeta();
  syncDurationBounds();

  try {
    state.db = await openDB();
  } catch {
    state.db = null;
  }

  applyLanguage();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

init();
