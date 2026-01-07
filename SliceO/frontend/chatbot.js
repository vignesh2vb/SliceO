/* ===============================
   CHAT ELEMENTS
================================ */
const chatArea = document.getElementById("chatArea");
const input = document.getElementById("userInput");

/* ===============================
   SEND MESSAGE
================================ */
function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        const reply = getBotReply(text);
        addMessage(reply, "bot");
        speak(reply);
    }, 600);
}

/* ===============================
   ADD MESSAGE
================================ */
function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = sender === "user" ? "user-msg" : "bot-msg";
    msg.innerText = text;
    chatArea.appendChild(msg);
    chatArea.scrollTop = chatArea.scrollHeight;
}

/* ===============================
   COLLEGE-BASED BOT LOGIC
================================ */
function getBotReply(text) {

    const lang = document.getElementById("language").value;
    text = text.toLowerCase();

    /* ---------- TAMIL ---------- */
    if (lang === "ta-IN") {

        if (text.includes("admission") || text.includes("சேர்க்கை"))
            return "தந்தை பெரியார் அரசு தொழில்நுட்பக் கல்லூரியில் சேர்க்கை தமிழ்நாடு அரசின் விதிமுறைகளின்படி நடைபெறுகிறது.";

        if (text.includes("fees") || text.includes("கட்டணம்"))
            return "TPGIT ஒரு அரசு நிறுவனம். கட்டணங்கள் அரசு விதிப்படி மிகக் குறைவாக வசூலிக்கப்படுகிறது.";

        if (text.includes("department") || text.includes("பிரிவு"))
            return "TPGIT கல்லூரியில் CSE, ECE, EEE, Mechanical மற்றும் Civil பொறியியல் பிரிவுகள் உள்ளன.";

        if (text.includes("hostel") || text.includes("விடுதி"))
            return "TPGIT கல்லூரியில் மாணவர்கள் மற்றும் மாணவிகளுக்கான தனித்தனி அரசு விடுதி வசதி உள்ளது.";

        if (text.includes("placement") || text.includes("வேலை"))
            return "TPGIT கல்லூரியில் பயிற்சி மற்றும் வேலைவாய்ப்பு பிரிவு செயல்படுகிறது.";

        return "TPGIT தொடர்பான உங்கள் கேள்வியை தெளிவாக கேளுங்கள்.";
    }

    /* ---------- HINDI ---------- */
    if (lang === "hi-IN") {

        if (text.includes("admission"))
            return "थंथई पेरियार सरकारी प्रौद्योगिकी संस्थान में प्रवेश सरकारी नियमों के अनुसार किया जाता है।";

        if (text.includes("fees"))
            return "TPGIT एक सरकारी कॉलेज है, इसलिए यहाँ की फीस बहुत कम होती है।";

        if (text.includes("department"))
            return "TPGIT में CSE, ECE, EEE, मैकेनिकल और सिविल इंजीनियरिंग विभाग हैं।";

        return "कृपया TPGIT से संबंधित प्रश्न पूछें।";
    }

    /* ---------- ENGLISH ---------- */
    if (text.includes("admission"))
        return "Admission in Thanthai Periyar Government Institute of Technology is done as per Tamil Nadu Government norms.";

    if (text.includes("fees"))
        return "TPGIT is a government institution, so the fees are affordable and fixed by the government.";

    if (text.includes("department"))
        return "TPGIT offers CSE, ECE, EEE, Mechanical and Civil Engineering departments.";

    if (text.includes("hostel"))
        return "Separate hostel facilities are available for boys and girls at TPGIT.";

    if (text.includes("placement"))
        return "TPGIT has a Training and Placement Cell to support students.";

    return "I can help you with information related to THANTHAI PERIYAR College.";
}

/* ===============================
   VOICE OUTPUT
   Tamil → Google TTS
   English/Hindi → Browser
================================ */
async function speak(text) {

    const lang = document.getElementById("language").value;

    /* ----- TAMIL (REAL VOICE) ----- */
    if (lang === "ta-IN") {

        const API_KEY = "PASTE_YOUR_GOOGLE_API_KEY_HERE";

        try {
            const response = await fetch(
                `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        input: { text: text },
                        voice: {
                            languageCode: "ta-IN",
                            name: "ta-IN-Wavenet-A"
                        },
                        audioConfig: {
                            audioEncoding: "MP3"
                        }
                    })
                }
            );

            const data = await response.json();

            if (data.audioContent) {
                const audio = new Audio(
                    "data:audio/mp3;base64," + data.audioContent
                );
                audio.play();
            }

        } catch (e) {
            console.error("Tamil voice error", e);
        }

        return;
    }

    /* ----- ENGLISH / HINDI ----- */
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.95;
    utter.pitch = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}

/* ===============================
   VOICE INPUT (ASK QUESTIONS)
================================ */
function startVoice() {
    if (!("webkitSpeechRecognition" in window)) {
        alert("Voice input not supported");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = document.getElementById("language").value;
    recognition.start();

    recognition.onresult = function (event) {
        input.value = event.results[0][0].transcript;
        sendMessage();
    };
}

async function speak(text) {

    const lang = document.getElementById("language").value;

    /* ======================
       TAMIL → GOOGLE TTS
    ====================== */
    if (lang === "ta-IN") {

        const API_KEY = "PASTE_YOUR_GOOGLE_API_KEY_HERE";

        try {
            const response = await fetch(
                `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        input: { text: text },
                        voice: {
                            languageCode: "ta-IN",
                            name: "ta-IN-Wavenet-A"
                        },
                        audioConfig: {
                            audioEncoding: "MP3"
                        }
                    })
                }
            );

            const data = await response.json();

            if (data.audioContent) {
                const audio = new Audio(
                    "data:audio/mp3;base64," + data.audioContent
                );
                audio.play();
            } else {
                console.error("No audio content from Google TTS", data);
            }

        } catch (err) {
            console.error("Google Tamil TTS error:", err);
        }

        return; // 🔴 STOP here
    }

    /* ======================
       ENGLISH / HINDI → BROWSER
    ====================== */
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.95;

    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}
