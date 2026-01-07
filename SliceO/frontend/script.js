let isMuted = true;
let voices = [];

/* Load voices safely */
function loadVoices() {
    voices = speechSynthesis.getVoices();
}

speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

/* Toggle voice ON / OFF */
function toggleVoice() {
    const btn = document.getElementById("voiceBtn");

    if (isMuted) {
        isMuted = false;
        btn.innerText = "🔊";
        speakWelcome();
    } else {
        isMuted = true;
        btn.innerText = "🔇";
        speechSynthesis.cancel();
    }
}

/* Speak welcome message */
function speakWelcome() {
    if (isMuted) return;

    const lang = document.getElementById("language").value;
    let text = "";

    if (lang === "ta-IN") {
        text =
            "வணக்கம்! தந்தை பெரியார் அரசு தொழில்நுட்பக் கல்லூரி அரட்ட்டை இயல்லிக்கு உங்களை அன்புடன் வரவேற்கிறோம்.";
    }
    else if (lang === "hi-IN") {
        text =
            "नमस्ते! थंथई पेरियार सरकारी प्रौद्योगिकी संस्थान चैटबॉट में आपका हार्दिक स्वागत है।";
    }
    else {
        text =
            "Welcome to Thanthai Periyar Government Institute of Technology Chatbot.";
    }

    const utter = new SpeechSynthesisUtterance(text);

    const safeVoice =
        voices.find(v => v.lang.startsWith("hi")) ||
        voices.find(v => v.lang.startsWith("en"));

    if (safeVoice) utter.voice = safeVoice;

    utter.lang = lang;
    utter.rate = 0.95;
    utter.pitch = 1.2;
    utter.volume = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}

/* ======================
   LOGIN LOGIC (ADDED)
====================== */

function login() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const error = document.getElementById("loginError");

    const COMMON_USER = "sliceo";
    const COMMON_PASS = "sliceo@2026";

    if (user === COMMON_USER && pass === COMMON_PASS) {
        window.location.href = "chatbot.html";
    } else {
        error.innerText = "❌ Invalid Username or Password";
    }
}
