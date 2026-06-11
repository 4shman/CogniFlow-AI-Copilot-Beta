// ==========================================
// COGNIFLOW AI - BETA / SIMULATION MODE
// ==========================================
const chatMessages = document.getElementById("chat-messages");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const micBtn = document.getElementById("mic-btn");
const welcomeScreen = document.getElementById("welcome-screen");

// Aura Elements
const modeChat = document.getElementById("mode-chat");
const modeAura = document.getElementById("mode-aura");
const auraInterface = document.getElementById("aura-interface");
const chatFooter = document.getElementById("chat-footer");
const auraTrigger = document.getElementById("aura-trigger");
const auraStatus = document.getElementById("aura-status");
const auraSubtitle = document.getElementById("aura-subtitle");

let isAuraMode = false;

// 1. SISTEM GANTI MODE
modeChat.addEventListener("click", () => {
  isAuraMode = false;
  modeChat.classList.add("active");
  modeAura.classList.remove("active");
  chatMessages.style.display = "flex";
  chatFooter.style.display = "block";
  auraInterface.style.display = "none";
  document.getElementById("header-title").innerText = "CogniFlow Core v2.6";
});

modeAura.addEventListener("click", () => {
  isAuraMode = true;
  modeAura.classList.add("active");
  modeChat.classList.remove("active");
  chatMessages.style.display = "none";
  chatFooter.style.display = "none";
  auraInterface.style.display = "flex";
  document.getElementById("header-title").innerText =
    "Aura Voice Engine (Beta)";
});

document
  .getElementById("new-chat-btn")
  .addEventListener("click", () => location.reload());

// 2. TAMPILAN PESAN & SUARA (AURA)
function appendMessage(text, sender) {
  if (welcomeScreen) welcomeScreen.style.display = "none";
  const row = document.createElement("div");
  row.classList.add("message-row", sender);
  const bubble = document.createElement("div");
  bubble.classList.add("message-bubble");
  if (sender === "user") bubble.textContent = text;

  row.appendChild(bubble);
  chatMessages.appendChild(row);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return bubble;
}

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "id-ID";
  utterance.rate = 1.0;

  utterance.onstart = () => {
    if (isAuraMode) {
      auraTrigger.classList.add("active");
      auraStatus.innerText = "Aura is Speaking...";
    }
  };
  utterance.onend = () => {
    auraTrigger.classList.remove("active");
    if (isAuraMode) auraStatus.innerText = "Aura is Standby";
  };
  window.speechSynthesis.speak(utterance);
}

// 3. OTAK SIMULASI (TANPA API - AMAN UNTUK PORTOFOLIO)
function getSimulatedResponse(userText) {
  const bubble = appendMessage("...", "ai");
  if (isAuraMode) {
    auraTrigger.classList.add("active");
    auraStatus.innerText = "Processing...";
  }

  const msg = userText.toLowerCase();
  let aiText = "";

  // Logika Jawaban
  if (msg.includes("perkenalkan diri") || msg.includes("siapa kamu")) {
    aiText =
      "Halo! Saya Aura, AI asisten berbasis web yang dikembangkan oleh Nur Muhammad Ashman. Saat ini saya berjalan dalam mode Beta Simulation untuk keperluan demonstrasi portofolio.";
  } else if (msg.includes("jam berapa") || msg.includes("waktu")) {
    const now = new Date();
    aiText = `Sekarang menunjukkan pukul ${now.toLocaleTimeString("id-ID")}.`;
  } else if (msg.includes("youtube")) {
    aiText = "Membuka YouTube di tab baru...";
    setTimeout(() => window.open("https://youtube.com", "_blank"), 1500);
  } else if (msg.includes("spotify")) {
    aiText = "Membuka Spotify Web Player...";
    setTimeout(() => window.open("https://open.spotify.com", "_blank"), 1500);
  } else {
    aiText = `Perintah "${userText}" diterima. Karena saat ini sistem berjalan dalam mode Beta Front-End, koneksi ke server utama sedang ditangguhkan. Silakan coba perintah seperti "Perkenalkan dirimu", "Jam berapa", atau "Buka YouTube".`;
  }

  // Efek Mengetik Jeda
  setTimeout(() => {
    bubble.textContent = "";
    let i = 0;
    const typing = setInterval(() => {
      bubble.textContent += aiText.charAt(i);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      i++;
      if (i >= aiText.length) clearInterval(typing);
    }, 20);

    if (isAuraMode) {
      auraSubtitle.innerText =
        aiText.length > 50 ? aiText.substring(0, 50) + "..." : aiText;
      speakText(aiText);
    }
  }, 600); // jeda mikir
}

// 4. HANDLER INPUT
function handleSend() {
  const text = userInput.value.trim();
  if (text === "") return;
  appendMessage(text, "user");
  userInput.value = "";
  getSimulatedResponse(text);
}

sendBtn.addEventListener("click", handleSend);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleSend();
});
window.autoFillCommand = function (text) {
  userInput.value = text;
  handleSend();
};

// 5. MIKROFON (MENDENGARKAN)
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "id-ID";

  recognition.onstart = function () {
    if (isAuraMode) {
      window.speechSynthesis.cancel();
      auraTrigger.classList.add("active");
      auraStatus.innerText = "Listening...";
      auraSubtitle.innerText = "Bicara sekarang...";
    } else {
      micBtn.classList.add("recording");
      userInput.placeholder = "Mendengarkan...";
    }
  };

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    if (isAuraMode) {
      auraSubtitle.innerText = `"${transcript}"`;
      getSimulatedResponse(transcript);
    } else {
      userInput.value = transcript;
      handleSend();
    }
  };

  recognition.onerror = recognition.onend = function () {
    micBtn.classList.remove("recording");
    userInput.placeholder = "Message CogniFlow AI...";
    if (isAuraMode && auraStatus.innerText === "Listening...") {
      auraTrigger.classList.remove("active");
      auraStatus.innerText = "Aura is Standby";
    }
  };

  micBtn.addEventListener("click", () => recognition.start());
  auraTrigger.addEventListener("click", () => recognition.start());
}
