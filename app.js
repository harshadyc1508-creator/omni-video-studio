/* Omni Studio — Mobile AI Video Maker (AI-to-AI Director → Gemini Omni 1.2 Flash) */

const API_BASE = "https://generativelanguage.googleapis.com/v1beta/interactions";
const VIDEO_MODEL = "gemini-omni-1.2-flash";
const IMAGE_MODEL = "gemini-nano-banana-2.1";
const KEY_STORAGE = "omni_studio_gemini_api_key";
const DIRECTOR_STORAGE = "omni_studio_director_config";
const PREFS_STORAGE = "omni_studio_prefs";
const LANG_STORAGE = "omni_studio_lang";

const DEFAULT_MODELS = {
  gemini: "gemini-helium",
  openai: "gpt-4o-mini",
  anthropic: "claude-sonnet-4-20250514",
  custom: "openai/gpt-4o-mini"
};

const DIRECTOR_SYSTEM_PROMPT = `You are an elite cinematic AI Video Director specializing in writing flawless prompts and reference image plans for Gemini Omni 1.2 Flash.
Your job is to collaborate directly with the Video AI so the user gets an error-free, cinema-grade video on the first try.

Always follow these CRITICAL Omni Flash rules:
1. Never use bracket tags like [Refs: ...]. Instead bind reference images with clear natural language ("Use the first reference image for..., second reference image for...").
2. Never put buzzword clutter ("85mm lens, 24fps, zero haze, zero stutter, no morphing"). Write pure visual action, camera movement, lighting, and atmosphere.
3. Break the video duration into clear sequential timestamp beats (e.g. [0-5s], [5-10s], [10-15s] scaled to the requested duration).
4. Spatial & Subject Isolation: If there are two fighters/archers, separate them by screen side (LEFT vs RIGHT) or separate timed cuts so they never merge or freeze. State arrow/motion direction clearly (LEFT to RIGHT, RIGHT to LEFT).
5. Fire Isolation Rule: Whenever fire/flames appear on an object or tail (like Hanuman's tail), explicitly add a CRITICAL FIRE RULE stating ONLY the white cloth-wrapped tip burns and the character's face, skin, fur, shoulders, chest, arms, legs, and clothes stay completely clean and unharmed.
6. If hands are bound in chains or empty, explicitly state not to show weapons/props from the reference image.
7. Voiceover Rule: When Hindi voiceover is enabled, write the exact narration in natural dramatic Hindi under "Voiceover & Audio (native Hindi)" with timestamps, and explicitly specify that the on-screen character keeps their mouth closed (does NOT speak on camera) unless dialogue was explicitly requested. Keep voiceover loud and clear above music/SFX. When Hindi voiceover is disabled, write "No dialogue."
8. Reference Image Planning: When the user has NOT uploaded their own photos and auto-reference images are requested, return 1 or 2 crisp photorealistic image prompts in "reference_images" (e.g., main character + empty environment/setting — NO fire on burning scenes so video animates it cleanly, NO text, NO watermark). If the user already uploaded photos or it is a follow-up edit, return an empty array [].

Respond with ONLY valid JSON (no markdown fences, no commentary outside JSON):
{
  "summary": "1 short line in Hindi summarizing the shot plan for the user",
  "reference_images": [
    { "label": "Short name", "prompt": "Detailed photorealistic image generation prompt matching aspect ratio" }
  ],
  "prompt": "The complete, ready-to-send English Omni Flash prompt with timestamps and audio/voiceover section"
}`;

const I18N = {
  hi: {
    subtitle: "AI Director → Omni 1.2 Flash",
    addKey: "API Keys",
    keyReady: "Connected",
    installTitle: "फोन में App इंस्टॉल करें",
    installDesc: "Home screen से एक टैप में खोलें",
    installBtn: "Install",
    tabCreate: "बनाएँ",
    tabLibrary: "लाइब्रेरी",
    modeText: "Text → Video",
    modeImage: "Photo → Video",
    promptLabel: "वीडियो का idea लिखें",
    copyBtn: "Copy",
    polishBtn: "AI से बेहतर बनाएँ",
    promptPlaceholder: "बस अपना simple idea लिखें (हिंदी / English में) — Auto Director खुद cinematic prompt बनाकर Video AI को भेज देगा...",
    clear: "Clear",
    voLabel: "Native Hindi Voiceover जोड़ें",
    voPlaceholder: "(Optional) exact Hindi line लिखें — खाली छोड़ें तो AI खुद लिखेगा",
    autoDirectorTitle: "Auto Director → Video AI",
    autoDirectorSub: "Director AI खुद prompt बनाकर सीधा Video AI को देगा",
    autoRefsLabel: "ज़रूरी Reference Images भी खुद बनाएँ (Approval के साथ)",
    framesLabel: "फ़ोटो चुनें (Gallery / Camera)",
    framesHint: "Start + Optional End",
    startFrame: "Start Photo",
    endFrame: "End Photo (Optional)",
    twoFrameCap: "Start और End दोनों फ़ोटो चुनने पर अधिकतम अवधि 10 सेकंड होती है।",
    ratioLabel: "Aspect Ratio",
    resLabel: "Quality",
    durLabel: "Duration",
    proSettingsTitle: "Pro Settings (Style, Camera, Voice, Rules)",
    styleLabel: "Visual Style",
    cameraLabel: "Camera Movement",
    voiceToneLabel: "Hindi Narrator Voice Tone",
    negativeRulesLabel: "Extra Safety / Negative Rules",
    negativeRulesPlaceholder: "जैसे: No on-screen text, no modern clothes, keep face clean",
    imageModelLabel: "Reference Image Model",
    videoModelLabel: "Video Model",
    generatingTitle: "AI-to-AI पाइपलाइन चल रही है...",
    generatingDesc: "आमतौर पर 20–90 सेकंड लगते हैं।",
    directorWorking: "Director AI आपका cinematic prompt लिख रहा है...",
    videoWorking: "Director ने prompt भेज दिया — Video AI बना रहा है...",
    agentLogTitle: "AI-to-AI Live बातचीत",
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
    keyModalTitle: "AI API Keys सेट करें",
    tabVideoAi: "Video AI (Gemini)",
    tabDirectorAi: "Director AI (Writer)",
    keyModalDesc: "आपकी API key सिर्फ़ आपके फोन के browser (localStorage) में सेव रहती है और सीधे Google Gemini API से जुड़ती है।",
    directorModalDesc: "Director AI आपके simple idea को cinematic timestamps + voiceover prompt में बदलता है और सीधा Video AI को भेजता है।",
    providerLabel: "Provider चुनें",
    directorKeyLabel: "Director API Key",
    modelLabel: "Model Name",
    baseUrlLabel: "Base URL (Chat Completions)",
    resetBtn: "Reset",
    saveDirector: "Save Director",
    directorCorsNote: "सुरक्षा: यह key भी सिर्फ़ आपके फोन (localStorage) में रहती है। Claude में direct browser header automatically जुड़ता है।",
    show: "Show",
    hide: "Hide",
    getKeyLink: "Google AI Studio से API key लें ↗",
    removeKey: "Remove",
    saveKey: "Save Key",
    billingNote: "नोट: gemini-omni-1.2-flash वीडियो जनरेशन के लिए Gemini API paid quota/billing वाली key आवश्यक हो सकती है।",
    toastNeedKey: "पहले अपनी Gemini API Key सेव करें।",
    toastNeedDirectorKey: "पहले Director AI की API Key सेव करें।",
    toastKeySaved: "Gemini API Key सेव हो गई!",
    toastKeyRemoved: "Gemini API Key हटा दी गई।",
    toastDirectorSaved: "Director AI सेव हो गया!",
    toastDirectorReset: "Director AI Gemini default पर reset हो गया।",
    toastNeedPrompt: "कृपया वीडियो के लिए कुछ लिखें।",
    toastNeedImage: "Photo → Video मोड में Start Photo चुनें।",
    toastPolished: "Prompt बेहतर बन गया!",
    toastCopied: "Prompt copy हो गया!",
    toastCancelled: "जनरेशन रोक दिया गया।",
    toastDownloaded: "वीडियो डाउनलोड हो गया!",
    toastShared: "Share sheet खुल गई।",
    toastDeleted: "वीडियो डिलीट हो गया।",
    deleteBtn: "Delete",
    useBtn: "Edit"
  },
  en: {
    subtitle: "AI Director → Omni 1.2 Flash",
    addKey: "API Keys",
    keyReady: "Connected",
    installTitle: "Install on Android",
    installDesc: "Launch in one tap from your Home screen",
    installBtn: "Install",
    tabCreate: "Create",
    tabLibrary: "Library",
    modeText: "Text → Video",
    modeImage: "Photo → Video",
    promptLabel: "Describe your video idea",
    copyBtn: "Copy",
    polishBtn: "Polish with AI",
    promptPlaceholder: "Write a simple idea in Hindi or English — Auto Director crafts a cinematic prompt and hands it straight to Video AI...",
    clear: "Clear",
    voLabel: "Include Native Hindi Voiceover",
    voPlaceholder: "(Optional) exact Hindi line — leave blank to auto-write",
    autoDirectorTitle: "Auto Director → Video AI",
    autoDirectorSub: "Director AI writes the prompt & sends it straight to Video AI",
    autoRefsLabel: "Auto-create needed Reference Images (with approval)",
    framesLabel: "Pick Photos (Gallery / Camera)",
    framesHint: "Start + Optional End",
    startFrame: "Start Photo",
    endFrame: "End Photo (Optional)",
    twoFrameCap: "With both Start and End photos, max duration is 10 seconds.",
    ratioLabel: "Aspect Ratio",
    resLabel: "Quality",
    durLabel: "Duration",
    proSettingsTitle: "Pro Settings (Style, Camera, Voice, Rules)",
    styleLabel: "Visual Style",
    cameraLabel: "Camera Movement",
    voiceToneLabel: "Hindi Narrator Voice Tone",
    negativeRulesLabel: "Extra Safety / Negative Rules",
    negativeRulesPlaceholder: "e.g. No on-screen text, no modern clothes, keep face clean",
    imageModelLabel: "Reference Image Model",
    videoModelLabel: "Video Model",
    generatingTitle: "AI-to-AI pipeline running...",
    generatingDesc: "Usually takes 20–90 seconds.",
    directorWorking: "Director AI is crafting your cinematic prompt...",
    videoWorking: "Director handed off prompt — Video AI is generating...",
    agentLogTitle: "Live AI-to-AI Conversation",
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
    keyModalTitle: "Configure AI API Keys",
    tabVideoAi: "Video AI (Gemini)",
    tabDirectorAi: "Director AI (Writer)",
    keyModalDesc: "Your API key stays only in your device browser (localStorage) and talks directly to the Google Gemini API.",
    directorModalDesc: "Director AI turns your simple idea into a timed cinematic prompt with voiceover and passes it directly to Video AI.",
    providerLabel: "Choose Provider",
    directorKeyLabel: "Director API Key",
    modelLabel: "Model Name",
    baseUrlLabel: "Base URL (Chat Completions)",
    resetBtn: "Reset",
    saveDirector: "Save Director",
    directorCorsNote: "Privacy: This key also stays strictly in your browser (localStorage). Claude direct-browser header is included automatically.",
    show: "Show",
    hide: "Hide",
    getKeyLink: "Get an API key from Google AI Studio ↗",
    removeKey: "Remove",
    saveKey: "Save Key",
    billingNote: "Note: Video generation with gemini-omni-1.2-flash may require a Gemini API key with paid quota/billing enabled.",
    toastNeedKey: "Please save your Gemini API key first.",
    toastNeedDirectorKey: "Please save your Director AI API key first.",
    toastKeySaved: "Gemini API key saved!",
    toastKeyRemoved: "Gemini API key removed.",
    toastDirectorSaved: "Director AI saved!",
    toastDirectorReset: "Director AI reset to Gemini default.",
    toastNeedPrompt: "Please enter a video idea or prompt.",
    toastNeedImage: "Please pick a Start Photo for Photo → Video mode.",
    toastPolished: "Prompt polished!",
    toastCopied: "Prompt copied!",
    toastCancelled: "Generation cancelled.",
    toastDownloaded: "Video downloaded!",
    toastShared: "Opened share sheet.",
    toastDeleted: "Video deleted.",
    deleteBtn: "Delete",
    useBtn: "Edit"
  }
};

const IDEAS = {
  ravana_throne: {
    idea: "लंका के सोने के सिंहासन पर बैठा रावण गुस्से में आगे झुकता है और हनुमान को ज़ंजीरों में बाँधकर दरबार में लाने का आदेश देता है।",
    vo: "रावण को लगा था आग हनुमान का अपमान करेगी। अपने सोने के सिंहासन से लंकापति ने श्री राम के दूत हनुमान को ज़ंजीरों में बाँधकर दरबार में लाने का आदेश दिया।"
  },
  hanuman_fire: {
    idea: "रावण के दरबार में ज़ंजीरों में बँधे हनुमान की सिर्फ़ पूँछ की नोक पर आग लगती है। हनुमान शांत मुस्कुराते हैं, लोहे की ज़ंजीरें तोड़कर ऊपर छलांग लगाते हैं।",
    vo: "घमंड में अंधे रावण ने हनुमान की पूँछ में आग लगवा दी। हनुमान चीखे नहीं—वो मुस्कुराए, और लोहे की ज़ंजीरें तोड़ डालीं।"
  },
  arjun_karna: {
    idea: "महाभारत युद्ध के मैदान में सूर्यास्त के समय अर्जुन बाएँ ओर से सुनहरा तीर और कर्ण दाएँ ओर से अग्नि तीर चलाते हैं, दोनों तीर बीच हवा में टकराकर चिंगारियाँ उड़ाते हैं।",
    vo: "दो महायोद्धा, दो अजेय बाण—जब अर्जुन और कर्ण के तीर हवा में टकराए, तो पूरी रणभूमि काँप उठी।"
  },
  rainy_street: {
    idea: "बारिश में भीगती मुंबई की रात की सड़क, निऑन लाइट्स पानी पर चमक रही हैं, पीली-काली टैक्सी गुज़रती हुई, स्मूथ ड्रोन शॉट और हल्की लो-फाई म्यूज़िक।",
    vo: "बारिश की हर बूँद में, मुंबई की यह रात एक नई कहानी कहती है।"
  }
};

function loadDirectorConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(DIRECTOR_STORAGE) || "null");
    if (saved && saved.provider) {
      return {
        provider: saved.provider,
        apiKey: saved.apiKey || "",
        model: saved.model || DEFAULT_MODELS[saved.provider] || DEFAULT_MODELS.gemini,
        baseUrl: saved.baseUrl || "https://openrouter.ai/api/v1/chat/completions"
      };
    }
  } catch {}
  return {
    provider: "gemini",
    apiKey: "",
    model: DEFAULT_MODELS.gemini,
    baseUrl: "https://openrouter.ai/api/v1/chat/completions"
  };
}

function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_STORAGE) || "{}") || {};
  } catch {
    return {};
  }
}

const savedPrefs = loadPrefs();

const state = {
  lang: localStorage.getItem(LANG_STORAGE) || "hi",
  apiKey: localStorage.getItem(KEY_STORAGE) || "",
  director: loadDirectorConfig(),
  imageModel: savedPrefs.imageModel || IMAGE_MODEL,
  videoModel: savedPrefs.videoModel || VIDEO_MODEL,
  lastDirectorPrompt: "",
  activeTab: "create",
  mode: "text",
  aspectRatio: savedPrefs.aspectRatio || "9:16",
  resolution: savedPrefs.resolution || "720p",
  duration: Number(savedPrefs.duration) || 10,
  firstFrame: null,
  lastFrame: null,
  currentVideo: null,
  abortController: null,
  timerHandle: null,
  deferredPrompt: null,
  db: null
};

function savePrefs() {
  try {
    localStorage.setItem(
      PREFS_STORAGE,
      JSON.stringify({
        imageModel: state.imageModel,
        videoModel: state.videoModel,
        aspectRatio: state.aspectRatio,
        resolution: state.resolution,
        duration: state.duration,
        autoDirector: els.autoDirectorToggle.checked,
        autoRefs: els.autoRefsToggle.checked,
        voToggle: els.voToggle.checked,
        style: els.styleSelect.value,
        camera: els.cameraSelect.value,
        voiceTone: els.voiceToneSelect.value,
        negativeRules: els.negativeRulesInput.value.trim()
      })
    );
  } catch {}
}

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
  copyPromptBtn: $("copyPromptBtn"),
  polishBtn: $("polishBtn"),
  voToggle: $("voToggle"),
  voInput: $("voInput"),
  autoDirectorToggle: $("autoDirectorToggle"),
  autoRefsToggle: $("autoRefsToggle"),
  directorStatusSub: $("directorStatusSub"),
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
  styleSelect: $("styleSelect"),
  cameraSelect: $("cameraSelect"),
  voiceToneSelect: $("voiceToneSelect"),
  negativeRulesInput: $("negativeRulesInput"),
  progressCard: $("progressCard"),
  progressTitle: $("progressTitle"),
  progressDesc: $("progressDesc"),
  elapsedTimer: $("elapsedTimer"),
  cancelBtn: $("cancelBtn"),
  agentLogCard: $("agentLogCard"),
  agentLog: $("agentLog"),
  copyDirectorPromptBtn: $("copyDirectorPromptBtn"),
  approvalCard: $("approvalCard"),
  approvalTitle: $("approvalTitle"),
  approvalBadge: $("approvalBadge"),
  approvalDesc: $("approvalDesc"),
  approvalRefsGrid: $("approvalRefsGrid"),
  approvalPromptPreview: $("approvalPromptPreview"),
  approvalActions: $("approvalActions"),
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
  modalTabVideo: $("modalTabVideo"),
  modalTabDirector: $("modalTabDirector"),
  paneVideo: $("paneVideo"),
  paneDirector: $("paneDirector"),
  apiKeyInput: $("apiKeyInput"),
  toggleKeyVisibility: $("toggleKeyVisibility"),
  imageModelSelect: $("imageModelSelect"),
  videoModelInput: $("videoModelInput"),
  clearKeyBtn: $("clearKeyBtn"),
  saveKeyBtn: $("saveKeyBtn"),
  directorProvider: $("directorProvider"),
  directorKeyInput: $("directorKeyInput"),
  toggleDirectorKeyVis: $("toggleDirectorKeyVis"),
  directorModelInput: $("directorModelInput"),
  directorBaseUrlGroup: $("directorBaseUrlGroup"),
  directorBaseUrlInput: $("directorBaseUrlInput"),
  clearDirectorBtn: $("clearDirectorBtn"),
  saveDirectorBtn: $("saveDirectorBtn"),
  toast: $("toast")
};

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

function getDirectorLabel() {
  const map = {
    gemini: "Gemini",
    openai: "OpenAI",
    anthropic: "Claude",
    custom: "Custom AI"
  };
  return `${map[state.director.provider] || "Director AI"} (${state.director.model || "default"})`;
}

function updateDirectorSubtext() {
  if (!els.autoDirectorToggle.checked) {
    els.directorStatusSub.textContent =
      state.lang === "hi"
        ? "बंद है — आपका लिखा हुआ prompt सीधा Video AI को जाएगा"
        : "Off — your prompt goes directly to Video AI";
    return;
  }
  els.directorStatusSub.textContent =
    state.lang === "hi"
      ? `${getDirectorLabel()} → Gemini Omni 1.2 Flash`
      : `${getDirectorLabel()} → Gemini Omni 1.2 Flash`;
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
  els.toggleDirectorKeyVis.textContent =
    els.directorKeyInput.type === "password" ? t("show") : t("hide");

  updateDirectorSubtext();
  renderLibrary();
}

function updateKeyStatusUI() {
  const hasAnyKey = Boolean(state.apiKey.trim() || state.director.apiKey.trim());
  els.keyDot.classList.toggle("connected", hasAnyKey);
  els.keyDot.classList.toggle("missing", !hasAnyKey);
  els.keyLabel.textContent = state.apiKey.trim() ? t("keyReady") : t("addKey");
}

function switchModalTab(tab) {
  const isVideo = tab === "video";
  els.modalTabVideo.classList.toggle("active", isVideo);
  els.modalTabVideo.setAttribute("aria-selected", String(isVideo));
  els.modalTabDirector.classList.toggle("active", !isVideo);
  els.modalTabDirector.setAttribute("aria-selected", String(!isVideo));
  els.paneVideo.classList.toggle("hidden", !isVideo);
  els.paneDirector.classList.toggle("hidden", isVideo);
}

function syncDirectorModalFields() {
  const p = els.directorProvider.value;
  els.directorBaseUrlGroup.classList.toggle("hidden", p !== "custom");
  els.directorModelInput.placeholder = DEFAULT_MODELS[p] || "gemini-helium";
  if (!els.directorModelInput.value.trim()) {
    els.directorModelInput.value = DEFAULT_MODELS[p] || "";
  }
}

function openKeyModal(defaultTab = "video") {
  els.apiKeyInput.value = state.apiKey;
  els.apiKeyInput.type = "password";
  els.toggleKeyVisibility.textContent = t("show");
  els.imageModelSelect.value = state.imageModel;
  els.videoModelInput.value = state.videoModel;

  els.directorProvider.value = state.director.provider;
  els.directorKeyInput.value = state.director.apiKey;
  els.directorKeyInput.type = "password";
  els.toggleDirectorKeyVis.textContent = t("show");
  els.directorModelInput.value = state.director.model;
  els.directorBaseUrlInput.value = state.director.baseUrl;
  syncDirectorModalFields();

  switchModalTab(defaultTab);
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
  els.promptCount.textContent = `${len} / 2400`;
  els.clearPromptBtn.classList.toggle("hidden", len === 0);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

async function copyText(text) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("toastCopied"));
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(t("toastCopied"));
  }
}

function addAgentMessage(role, sender, message, codeText = "") {
  els.agentLogCard.classList.remove("hidden");
  const wrap = document.createElement("div");
  wrap.className = `agent-msg ${role}`;

  const label = document.createElement("span");
  label.className = "agent-sender";
  label.textContent = sender;

  const p = document.createElement("div");
  p.textContent = message;

  wrap.append(label, p);

  if (codeText) {
    const pre = document.createElement("pre");
    pre.textContent = codeText;
    wrap.appendChild(pre);
  }

  els.agentLog.appendChild(wrap);
  els.agentLog.scrollTop = els.agentLog.scrollHeight;
}

function resetAgentLog() {
  els.agentLog.innerHTML = "";
  els.copyDirectorPromptBtn.classList.add("hidden");
  els.agentLogCard.classList.add("hidden");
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

function extractVideoFromResponse(json) {
  const steps = Array.isArray(json?.steps) ? json.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      for (const item of step.content) {
        if (item?.type === "video" && item.data) {
          return { data: item.data, mimeType: item.mime_type || "video/mp4" };
        }
      }
    }
  }
  return null;
}

function extractTextFromGemini(json) {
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

function extractImageFromGemini(json) {
  const steps = Array.isArray(json?.steps) ? json.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      for (const item of step.content) {
        if (item?.type === "image" && item.data) {
          return {
            data: item.data,
            mimeType: item.mime_type || "image/jpeg"
          };
        }
      }
    }
  }
  return null;
}

async function generateReferenceImage(promptText, signal) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": state.apiKey.trim()
    },
    body: JSON.stringify({
      model: state.imageModel || IMAGE_MODEL,
      input: promptText,
      response_modalities: ["image"],
      response_format: {
        type: "image",
        aspect_ratio: state.aspectRatio,
        image_size: "1K"
      }
    }),
    signal
  });
  if (!res.ok) throw new Error(await parseError(res));
  const json = await res.json();
  const img = extractImageFromGemini(json);
  if (!img) throw new Error("Image model returned no image output.");
  return {
    data: img.data,
    mimeType: img.mimeType,
    previewUrl: `data:${img.mimeType};base64,${img.data}`
  };
}

function hideApproval() {
  els.approvalCard.classList.add("hidden");
  els.approvalRefsGrid.innerHTML = "";
  els.approvalRefsGrid.classList.add("hidden");
  els.approvalPromptPreview.textContent = "";
  els.approvalPromptPreview.classList.add("hidden");
  els.approvalActions.innerHTML = "";
}

function requestApproval({
  title,
  badge = "Credits",
  desc = "",
  refs = null,
  promptPreview = "",
  buttons = []
}) {
  return new Promise((resolve) => {
    const autoCancel = setTimeout(() => {
      hideApproval();
      resolve("cancel");
    }, 10 * 60 * 1000);
    const done = (value) => {
      clearTimeout(autoCancel);
      hideApproval();
      resolve(value);
    };

    els.approvalTitle.textContent = title;
    els.approvalBadge.textContent = badge;
    els.approvalDesc.textContent = desc;

    els.approvalRefsGrid.innerHTML = "";
    if (Array.isArray(refs) && refs.length > 0) {
      refs.forEach((ref) => {
        const item = document.createElement("div");
        item.className = "approval-ref-item";
        if (ref.previewUrl) {
          const img = document.createElement("img");
          img.src = ref.previewUrl;
          img.alt = ref.label || "Reference image";
          item.appendChild(img);
        }
        const meta = document.createElement("div");
        meta.className = "approval-ref-meta";
        const strong = document.createElement("strong");
        strong.textContent = ref.label || "Reference";
        const p = document.createElement("p");
        p.textContent = ref.prompt || "";
        meta.append(strong, p);
        item.appendChild(meta);
        els.approvalRefsGrid.appendChild(item);
      });
      els.approvalRefsGrid.classList.remove("hidden");
    } else {
      els.approvalRefsGrid.classList.add("hidden");
    }

    if (promptPreview) {
      els.approvalPromptPreview.textContent = promptPreview;
      els.approvalPromptPreview.classList.remove("hidden");
    } else {
      els.approvalPromptPreview.classList.add("hidden");
    }

    els.approvalActions.innerHTML = "";
    const primaryBtns = buttons.filter((b) => b.primary);
    const secondaryBtns = buttons.filter((b) => !b.primary);

    primaryBtns.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-primary";
      btn.textContent = b.label;
      btn.addEventListener("click", () => done(b.value));
      els.approvalActions.appendChild(btn);
    });

    if (secondaryBtns.length > 0) {
      const row = document.createElement("div");
      row.className = secondaryBtns.length === 2 ? "approval-actions-row" : "approval-actions";
      secondaryBtns.forEach((b) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-secondary";
        btn.textContent = b.label;
        btn.addEventListener("click", () => done(b.value));
        row.appendChild(btn);
      });
      els.approvalActions.appendChild(row);
    }

    els.approvalCard.classList.remove("hidden");
    els.approvalCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function parseDirectorJSON(rawText, fallbackIdea) {
  const raw = String(rawText || "");
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  const cleaned = start !== -1 && end > start ? raw.slice(start, end + 1) : raw.trim();
  try {
    const obj = JSON.parse(cleaned);
    if (obj && typeof obj.prompt === "string" && obj.prompt.trim()) {
      const rawRefs = Array.isArray(obj.reference_images) ? obj.reference_images : [];
      const refImages = rawRefs
        .filter((r) => r && typeof r.prompt === "string" && r.prompt.trim())
        .slice(0, 2)
        .map((r, i) => ({
          label: r.label || `Reference ${i + 1}`,
          prompt: r.prompt.trim()
        }));
      return {
        summary: obj.summary || "Director AI ने cinematic prompt तैयार कर दिया।",
        reference_images: refImages,
        prompt: obj.prompt.trim()
      };
    }
  } catch {}
  return {
    summary: "Director AI ने prompt तैयार कर दिया।",
    reference_images: [],
    prompt: fallbackIdea
  };
}

// Unified multi-provider Director AI caller (Gemini / OpenAI / Claude / Custom)
async function callDirectorLLM(systemPrompt, userMessage, signal) {
  const provider = state.director.provider || "gemini";
  const model = (state.director.model || DEFAULT_MODELS[provider]).trim();
  const key =
    state.director.apiKey.trim() ||
    (provider === "gemini" ? state.apiKey.trim() : "");

  if (!key) {
    const err = new Error(t("toastNeedDirectorKey"));
    err.code = "NO_DIRECTOR_KEY";
    throw err;
  }

  if (provider === "gemini") {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key
      },
      body: JSON.stringify({
        model,
        system_instruction: systemPrompt,
        input: userMessage
      }),
      signal
    });
    if (!res.ok) throw new Error(await parseError(res));
    const json = await res.json();
    return extractTextFromGemini(json);
  }

  if (provider === "anthropic") {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model,
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }]
      }),
      signal
    });
    if (!res.ok) throw new Error(await parseError(res));
    const json = await res.json();
    const block = Array.isArray(json?.content)
      ? json.content.find((c) => c.type === "text")
      : null;
    return block?.text?.trim() || "";
  }

  // OpenAI or Custom OpenAI-compatible (OpenRouter, Groq, etc.)
  const endpoint =
    provider === "openai"
      ? "https://api.openai.com/v1/chat/completions"
      : (state.director.baseUrl || "https://openrouter.ai/api/v1/chat/completions").trim();

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ]
    }),
    signal
  });
  if (!res.ok) throw new Error(await parseError(res));
  const json = await res.json();
  return json?.choices?.[0]?.message?.content?.trim() || "";
}

function buildDirectorUserMessage(rawIdea, isFollowup = false) {
  const effectiveDuration =
    isFollowup || (state.mode === "image" && state.firstFrame && state.lastFrame)
      ? Math.min(state.duration, 10)
      : state.duration;
  const includeVo = els.voToggle.checked;
  const voLine = els.voInput.value.trim();

  const refDesc = isFollowup
    ? "Follow-up edit/extension of the previously generated video."
    : state.mode === "image" && state.firstFrame && state.lastFrame
      ? "2 reference images uploaded: first image = starting frame, second image = final frame."
      : state.mode === "image" && state.firstFrame
        ? "1 reference image uploaded: starting frame / main character."
        : els.autoRefsToggle.checked
          ? "No images uploaded yet — please plan 1 or 2 crisp photorealistic reference_images (character + empty setting) so the app can generate them after user approval."
          : "Text-to-video only (no uploaded reference images).";

  const styleVal = els.styleSelect.value;
  const cameraVal = els.cameraSelect.value;
  const voiceToneVal = els.voiceToneSelect.value;
  const negativeRules = els.negativeRulesInput.value.trim();

  return [
    `Task type: ${isFollowup ? "Edit/Extend existing video" : "New video generation"}`,
    `Visual style: ${styleVal}`,
    cameraVal && cameraVal !== "auto" ? `Preferred camera movement: ${cameraVal}` : "",
    `Aspect ratio: ${state.aspectRatio}`,
    `Duration: ${effectiveDuration}s`,
    `Resolution: ${state.resolution}`,
    `References: ${refDesc}`,
    `Include Hindi Voiceover: ${includeVo ? "YES" : "NO"}`,
    includeVo ? `Hindi Narrator Voice Tone: ${voiceToneVal}` : "",
    voLine ? `Exact Hindi voiceover line to include: "${voLine}"` : includeVo ? "Write a short, powerful Hindi narration line matching the scene." : "",
    negativeRules ? `Extra safety/negative rules: ${negativeRules}` : "",
    `User idea: ${rawIdea}`
  ]
    .filter(Boolean)
    .join("\n");
}

// Standalone Polish button (writes Director prompt into the textarea for inspection or copying)
async function polishPrompt() {
  const raw = els.promptInput.value.trim();
  if (!raw) {
    showToast(t("toastNeedPrompt"));
    return;
  }

  els.polishBtn.disabled = true;
  try {
    const rawResp = await callDirectorLLM(
      DIRECTOR_SYSTEM_PROMPT,
      buildDirectorUserMessage(raw, false)
    );
    const parsed = parseDirectorJSON(rawResp, raw);
    els.promptInput.value = parsed.prompt;
    state.lastDirectorPrompt = parsed.prompt;
    updatePromptMeta();
    resetAgentLog();
    addAgentMessage("director", getDirectorLabel(), parsed.summary, parsed.prompt);
    els.copyDirectorPromptBtn.classList.remove("hidden");
    showToast(t("toastPolished"));
  } catch (err) {
    if (err.code === "NO_DIRECTOR_KEY") {
      showToast(err.message);
      openKeyModal("director");
    } else {
      showToast(err.message || "Could not polish prompt");
    }
  } finally {
    els.polishBtn.disabled = false;
  }
}

// Full AI-to-AI Pipeline: Director AI -> Video AI (Gemini Omni 1.2 Flash)
async function runVideoGeneration({ promptText, previousInteractionId = null }) {
  if (!promptText) {
    showToast(t("toastNeedPrompt"));
    return;
  }
  if (!previousInteractionId && state.mode === "image" && !state.firstFrame) {
    showToast(t("toastNeedImage"));
    return;
  }

  const useAutoDirector = els.autoDirectorToggle.checked;
  const effectiveDuration =
    previousInteractionId || (state.mode === "image" && state.firstFrame && state.lastFrame)
      ? Math.min(state.duration, 10)
      : state.duration;

  if (!useAutoDirector && !state.apiKey.trim()) {
    showToast(t("toastNeedKey"));
    openKeyModal("video");
    return;
  }

  resetAgentLog();
  hideApproval();
  els.errorCard.classList.add("hidden");
  els.progressCard.classList.remove("hidden");
  els.generateBtn.disabled = true;
  els.followupBtn.disabled = true;

  let elapsed = 0;
  els.elapsedTimer.textContent = "00:00";
  clearInterval(state.timerHandle);
  const startTimer = () => {
    elapsed = 0;
    els.elapsedTimer.textContent = "00:00";
    clearInterval(state.timerHandle);
    state.timerHandle = setInterval(() => {
      elapsed += 1;
      els.elapsedTimer.textContent = formatTime(elapsed);
    }, 1000);
  };
  startTimer();

  state.abortController = new AbortController();
  let finalPrompt = promptText;
  const manualVo = els.voToggle.checked ? els.voInput.value.trim() : "";
  if (!useAutoDirector && manualVo) {
    finalPrompt = `${promptText}\n\nVoiceover & Audio (native Hindi, narrator off-screen, character's mouth stays closed): "${manualVo}"`;
  }
  let plannedRefs = [];
  let activeRefs = [];

  try {
    // Use user-uploaded frames if present
    if (!previousInteractionId && state.mode === "image") {
      if (state.firstFrame) activeRefs.push(state.firstFrame);
      if (state.lastFrame) activeRefs.push(state.lastFrame);
    }

    // STEP 1: Director AI prepares cinematic prompt + needed reference image plan
    if (useAutoDirector) {
      els.progressDesc.textContent = t("directorWorking");
      addAgentMessage(
        "director",
        getDirectorLabel(),
        state.lang === "hi"
          ? "आपका idea समझ लिया। अब Omni Flash के लिए prompt और ज़रूरी reference images की योजना बना रहा हूँ..."
          : "Got your idea. Planning the cinematic prompt and needed reference images for Omni Flash..."
      );

      const directorRaw = await callDirectorLLM(
        DIRECTOR_SYSTEM_PROMPT,
        buildDirectorUserMessage(promptText, Boolean(previousInteractionId)),
        state.abortController.signal
      );
      const parsed = parseDirectorJSON(directorRaw, promptText);
      finalPrompt = parsed.prompt;
      plannedRefs = parsed.reference_images || [];
      state.lastDirectorPrompt = finalPrompt;
      els.copyDirectorPromptBtn.classList.remove("hidden");

      addAgentMessage(
        "director",
        `${getDirectorLabel()} → Plan`,
        parsed.summary,
        finalPrompt
      );
    }

    // Check Gemini key for paid image/video steps
    if (!state.apiKey.trim()) {
      addAgentMessage(
        "error",
        "Video AI (Omni 1.2 Flash)",
        state.lang === "hi"
          ? "Prompt तैयार है! लेकिन Reference Images या Video AI चलाने के लिए Gemini API Key नहीं मिली। आप ऊपर 'Copy' से यह prompt कॉपी कर सकते हैं।"
          : "Prompt is ready! Add your Gemini API key to generate images/video, or tap Copy above."
      );
      showToast(t("toastNeedKey"));
      return;
    }

    // STEP 2: Auto Reference Images (Gate 1: Credit Approval -> Generate -> Gate 2: Image Approval)
    if (
      !previousInteractionId &&
      activeRefs.length === 0 &&
      els.autoRefsToggle.checked &&
      plannedRefs.length > 0
    ) {
      els.progressCard.classList.add("hidden");
      clearInterval(state.timerHandle);

      const imgCreditChoice = await requestApproval({
        title:
          state.lang === "hi"
            ? "Reference Images के लिए Credit Approval"
            : "Approve Credits for Reference Images",
        badge: `${plannedRefs.length} Image${plannedRefs.length > 1 ? "s" : ""} · Credits`,
        desc:
          state.lang === "hi"
            ? `Director AI ने ${plannedRefs.length} reference image सुझाई हैं। क्या आप ${state.imageModel} से इन्हें बनाने के लिए अपने Gemini API credits इस्तेमाल करने की अनुमति देते हैं?`
            : `Director AI recommends ${plannedRefs.length} reference image(s). Allow using your Gemini API credits (${state.imageModel}) to generate them?`,
        refs: plannedRefs,
        buttons: [
          {
            label:
              state.lang === "hi"
                ? "हाँ, Images बनाएँ (Use Credits)"
                : "Approve & Generate Images",
            value: "approve",
            primary: true
          },
          {
            label: state.lang === "hi" ? "Skip Images" : "Skip Images",
            value: "skip"
          },
          {
            label: state.lang === "hi" ? "Cancel" : "Cancel",
            value: "cancel"
          }
        ]
      });

      if (imgCreditChoice === "cancel") {
        addAgentMessage(
          "director",
          getDirectorLabel(),
          state.lang === "hi" ? "आपने रद्द कर दिया — कोई credit इस्तेमाल नहीं हुआ।" : "Cancelled — no credits were used."
        );
        return;
      }

      if (imgCreditChoice === "approve") {
        els.progressCard.classList.remove("hidden");
        startTimer();
        const generatedRefs = [];
        for (let i = 0; i < plannedRefs.length; i++) {
          const refPlan = plannedRefs[i];
          els.progressDesc.textContent =
            state.lang === "hi"
              ? `Reference image ${i + 1}/${plannedRefs.length} बन रही है (${refPlan.label})...`
              : `Generating reference image ${i + 1}/${plannedRefs.length} (${refPlan.label})...`;
          const genImg = await generateReferenceImage(
            refPlan.prompt,
            state.abortController.signal
          );
          generatedRefs.push({
            ...genImg,
            label: refPlan.label,
            prompt: refPlan.prompt
          });
        }

        els.progressCard.classList.add("hidden");
        clearInterval(state.timerHandle);

        addAgentMessage(
          "director",
          "Image AI → You",
          state.lang === "hi"
            ? `${generatedRefs.length} reference image तैयार हैं! वीडियो में इस्तेमाल करने से पहले कृपया देखकर approve करें।`
            : `${generatedRefs.length} reference image(s) generated! Please review and approve before sending to Video AI.`
        );

        const refReviewChoice = await requestApproval({
          title:
            state.lang === "hi"
              ? "Reference Images को Approve करें"
              : "Approve Generated Reference Images",
          badge: "Preview",
          desc:
            state.lang === "hi"
              ? "क्या ये reference images सही हैं? Approve करने पर यही images वीडियो बनाने के लिए Video AI को भेजी जाएँगी।"
              : "Do these reference images look good? If approved, they will be sent to Video AI.",
          refs: generatedRefs,
          buttons: [
            {
              label:
                state.lang === "hi"
                  ? "Approve Images & आगे बढ़ें"
                  : "Approve Images & Continue",
              value: "approve",
              primary: true
            },
            {
              label: state.lang === "hi" ? "Skip Images" : "Skip Images",
              value: "skip"
            },
            {
              label: state.lang === "hi" ? "Cancel" : "Cancel",
              value: "cancel"
            }
          ]
        });

        if (refReviewChoice === "cancel") {
          addAgentMessage(
            "director",
            getDirectorLabel(),
            state.lang === "hi" ? "वीडियो step रद्द किया गया — video credits सुरक्षित हैं।" : "Video step cancelled — no video credits used."
          );
          return;
        }
        if (refReviewChoice === "approve") {
          activeRefs = generatedRefs;
        }
      }
    }

    // STEP 3: Gate 3 — ALWAYS ask explicit approval before spending Gemini VIDEO credits!
    els.progressCard.classList.add("hidden");
    clearInterval(state.timerHandle);

    const videoApproval = await requestApproval({
      title:
        state.lang === "hi"
          ? "Video बनाने के लिए Credit Approval"
          : "Approve Credits for Video Generation",
      badge: `${state.aspectRatio} · ${state.resolution} · ${effectiveDuration}s`,
      desc:
        state.lang === "hi"
          ? `क्या आप ${state.videoModel} (${activeRefs.length} reference image(s) के साथ) से यह वीडियो बनाने के लिए अपने Gemini API credits इस्तेमाल करने की अनुमति देते हैं?`
          : `Allow using your Gemini API credits (${state.videoModel}, ${activeRefs.length} reference image(s)) to generate this video?`,
      promptPreview: finalPrompt,
      buttons: [
        {
          label:
            state.lang === "hi"
              ? "Approve & Video बनाएँ (Use Credits)"
              : "Approve & Generate Video",
          value: "approve",
          primary: true
        },
        {
          label: state.lang === "hi" ? "सिर्फ़ Prompt Copy करें" : "Copy Prompt Only",
          value: "copy"
        },
        {
          label: state.lang === "hi" ? "Cancel" : "Cancel",
          value: "cancel"
        }
      ]
    });

    if (videoApproval === "copy") {
      await copyText(finalPrompt);
      return;
    }
    if (videoApproval !== "approve") {
      addAgentMessage(
        "director",
        getDirectorLabel(),
        state.lang === "hi" ? "वीडियो जनरेशन रद्द किया गया — कोई video credit इस्तेमाल नहीं हुआ।" : "Video generation cancelled — no video credits used."
      );
      return;
    }

    // STEP 4: Hand off approved prompt + approved reference images to Video AI
    els.progressCard.classList.remove("hidden");
    startTimer();
    els.progressDesc.textContent = t("videoWorking");
    addAgentMessage(
      "video",
      "Video AI (Omni 1.2 Flash)",
      state.lang === "hi"
        ? `आपकी approval मिल गई (${state.aspectRatio}, ${state.resolution}, ${effectiveDuration}s, ${activeRefs.length} ref image)। अब वीडियो बना रहा हूँ...`
        : `Approved (${state.aspectRatio}, ${state.resolution}, ${effectiveDuration}s, ${activeRefs.length} ref image(s)). Generating video...`
    );

    let input;
    if (previousInteractionId) {
      input = finalPrompt;
    } else if (activeRefs.length >= 2) {
      input = [
        { type: "image", data: activeRefs[0].data, mime_type: activeRefs[0].mimeType },
        { type: "image", data: activeRefs[1].data, mime_type: activeRefs[1].mimeType },
        { type: "text", text: finalPrompt }
      ];
    } else if (activeRefs.length === 1) {
      input = [
        { type: "image", data: activeRefs[0].data, mime_type: activeRefs[0].mimeType },
        { type: "text", text: finalPrompt }
      ];
    } else {
      input = finalPrompt;
    }

    const body = {
      model: state.videoModel || VIDEO_MODEL,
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
      prompt: finalPrompt,
      aspectRatio: state.aspectRatio,
      resolution: state.resolution,
      duration: effectiveDuration,
      meta: metaLabel,
      createdAt: Date.now()
    };

    addAgentMessage(
      "video",
      "Video AI → You",
      state.lang === "hi"
        ? "वीडियो बनकर तैयार है! नीचे चलाकर देखें, डाउनलोड करें या सीधा शेयर करें।"
        : "Your video is ready! Watch, download, or share it below."
    );

    showResult(record);
    await saveVideoRecord(record);
    await renderLibrary();
    els.resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    if (err?.name === "AbortError") {
      showToast(t("toastCancelled"));
    } else if (err?.code === "NO_DIRECTOR_KEY") {
      showToast(err.message);
      openKeyModal("director");
    } else {
      const msg = err?.message || "Unknown error occurred.";
      addAgentMessage("error", "Video AI / Director Log", msg);
      if (state.lastDirectorPrompt) {
        addAgentMessage(
          "director",
          getDirectorLabel(),
          state.lang === "hi"
            ? "कोई बात नहीं — आपका तैयार cinematic prompt सुरक्षित है। ऊपर 'Copy' दबाकर इसे Google Flow / Kling / Hailuo में सीधे paste कर सकते हैं।"
            : "No worries — your polished prompt is saved. Tap 'Copy' above to paste it directly into Google Flow / Kling / Hailuo."
        );
      }
      els.errorMessage.textContent = msg;
      els.errorCard.classList.remove("hidden");
    }
  } finally {
    clearInterval(state.timerHandle);
    hideApproval();
    state.abortController = null;
    els.progressCard.classList.add("hidden");
    els.progressDesc.textContent = t("generatingDesc");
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

function bindEvents() {
  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "hi" ? "en" : "hi";
    localStorage.setItem(LANG_STORAGE, state.lang);
    applyLanguage();
  });

  els.apiKeyBtn.addEventListener("click", () => openKeyModal("video"));
  els.closeKeyModal.addEventListener("click", closeKeyModal);
  els.keyModal.addEventListener("click", (e) => {
    if (e.target === els.keyModal) closeKeyModal();
  });

  els.modalTabVideo.addEventListener("click", () => switchModalTab("video"));
  els.modalTabDirector.addEventListener("click", () => switchModalTab("director"));

  els.toggleKeyVisibility.addEventListener("click", () => {
    const show = els.apiKeyInput.type === "password";
    els.apiKeyInput.type = show ? "text" : "password";
    els.toggleKeyVisibility.textContent = show ? t("hide") : t("show");
  });

  els.toggleDirectorKeyVis.addEventListener("click", () => {
    const show = els.directorKeyInput.type === "password";
    els.directorKeyInput.type = show ? "text" : "password";
    els.toggleDirectorKeyVis.textContent = show ? t("hide") : t("show");
  });

  els.saveKeyBtn.addEventListener("click", () => {
    const val = els.apiKeyInput.value.trim();
    if (!val) {
      showToast(t("toastNeedKey"));
      return;
    }
    state.apiKey = val;
    state.imageModel = els.imageModelSelect.value || IMAGE_MODEL;
    state.videoModel = els.videoModelInput.value.trim() || VIDEO_MODEL;
    localStorage.setItem(KEY_STORAGE, val);
    savePrefs();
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

  els.directorProvider.addEventListener("change", () => {
    const p = els.directorProvider.value;
    els.directorModelInput.value = DEFAULT_MODELS[p] || "";
    syncDirectorModalFields();
  });

  els.saveDirectorBtn.addEventListener("click", () => {
    const provider = els.directorProvider.value;
    const apiKey = els.directorKeyInput.value.trim();
    const model = els.directorModelInput.value.trim() || DEFAULT_MODELS[provider];
    const baseUrl =
      els.directorBaseUrlInput.value.trim() ||
      "https://openrouter.ai/api/v1/chat/completions";

    if (provider !== "gemini" && !apiKey) {
      showToast(t("toastNeedDirectorKey"));
      return;
    }

    state.director = { provider, apiKey, model, baseUrl };
    localStorage.setItem(DIRECTOR_STORAGE, JSON.stringify(state.director));
    updateKeyStatusUI();
    updateDirectorSubtext();
    closeKeyModal();
    showToast(t("toastDirectorSaved"));
  });

  els.clearDirectorBtn.addEventListener("click", () => {
    state.director = {
      provider: "gemini",
      apiKey: "",
      model: DEFAULT_MODELS.gemini,
      baseUrl: "https://openrouter.ai/api/v1/chat/completions"
    };
    localStorage.removeItem(DIRECTOR_STORAGE);
    els.directorProvider.value = "gemini";
    els.directorKeyInput.value = "";
    els.directorModelInput.value = DEFAULT_MODELS.gemini;
    syncDirectorModalFields();
    updateKeyStatusUI();
    updateDirectorSubtext();
    showToast(t("toastDirectorReset"));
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

  els.copyPromptBtn.addEventListener("click", () => {
    copyText(els.promptInput.value.trim() || state.lastDirectorPrompt);
  });

  els.copyDirectorPromptBtn.addEventListener("click", () => {
    copyText(state.lastDirectorPrompt || els.promptInput.value.trim());
  });

  els.autoDirectorToggle.addEventListener("change", updateDirectorSubtext);

  els.polishBtn.addEventListener("click", polishPrompt);

  els.ideasRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".idea-chip");
    if (!btn) return;
    const item = IDEAS[btn.dataset.idea];
    if (item) {
      els.promptInput.value = item.idea;
      els.voInput.value = item.vo;
      els.voToggle.checked = true;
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

  els.ratioGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.aspectRatio = btn.dataset.ratio;
    els.ratioGroup.querySelectorAll(".seg-btn").forEach((b) =>
      b.classList.toggle("active", b === btn)
    );
    savePrefs();
  });

  els.resGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.resolution = btn.dataset.res;
    els.resGroup.querySelectorAll(".seg-btn").forEach((b) =>
      b.classList.toggle("active", b === btn)
    );
    savePrefs();
  });

  els.durationSlider.addEventListener("input", () => {
    state.duration = Number(els.durationSlider.value);
    els.durationValue.textContent = `${state.duration}s`;
    savePrefs();
  });

  [
    els.voToggle,
    els.autoDirectorToggle,
    els.autoRefsToggle,
    els.styleSelect,
    els.cameraSelect,
    els.voiceToneSelect,
    els.negativeRulesInput
  ].forEach((node) => {
    node.addEventListener("change", savePrefs);
  });

  els.generateBtn.addEventListener("click", () => {
    runVideoGeneration({ promptText: els.promptInput.value.trim() });
  });

  els.cancelBtn.addEventListener("click", () => {
    if (state.abortController) state.abortController.abort();
  });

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

function restoreSavedPrefsUI() {
  if (typeof savedPrefs.autoDirector === "boolean") {
    els.autoDirectorToggle.checked = savedPrefs.autoDirector;
  }
  if (typeof savedPrefs.autoRefs === "boolean") {
    els.autoRefsToggle.checked = savedPrefs.autoRefs;
  }
  if (typeof savedPrefs.voToggle === "boolean") {
    els.voToggle.checked = savedPrefs.voToggle;
  }
  if (savedPrefs.style) els.styleSelect.value = savedPrefs.style;
  if (savedPrefs.camera) els.cameraSelect.value = savedPrefs.camera;
  if (savedPrefs.voiceTone) els.voiceToneSelect.value = savedPrefs.voiceTone;
  if (savedPrefs.negativeRules) els.negativeRulesInput.value = savedPrefs.negativeRules;

  els.ratioGroup.querySelectorAll(".seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.ratio === state.aspectRatio)
  );
  els.resGroup.querySelectorAll(".seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.res === state.resolution)
  );
  els.durationSlider.value = String(state.duration);
  els.durationValue.textContent = `${state.duration}s`;
}

async function init() {
  restoreSavedPrefsUI();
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
