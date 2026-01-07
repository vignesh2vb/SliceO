from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os

# ✅ LangChain 1.x imports (IMPORTANT)
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

# ----------------------------------
# LOAD ENV
# ----------------------------------
load_dotenv()

app = Flask(__name__)
CORS(app)

# ----------------------------------
# LLM CONFIG
# ----------------------------------
llm = ChatOpenAI(
    model="gpt-3.5-turbo",
    temperature=0.3,
    max_tokens=300
)

output_parser = StrOutputParser()

# ----------------------------------
# MULTI-LANGUAGE SYSTEM PROMPTS
# ----------------------------------
SYSTEM_PROMPTS = {
    "en-US": "You are a helpful assistant for Thanthai Periyar Government Institute of Technology (TPGIT). Answer clearly and politely.",
    "ta-IN": "நீங்கள் தந்தை பெரியார் அரசு தொழில்நுட்பக் கல்லூரி (TPGIT) தொடர்பான உதவிகரமான உதவியாளர். தெளிவாகவும் மரியாதையுடனும் பதிலளிக்கவும்.",
    "hi-IN": "आप थंथई पेरियार सरकारी प्रौद्योगिकी संस्थान (TPGIT) के लिए एक सहायक सहायक हैं। स्पष्ट और विनम्र उत्तर दें।"
}

# ----------------------------------
# BUILD LANGCHAIN PIPELINE
# ----------------------------------
def build_chain(language):
    system_prompt = SYSTEM_PROMPTS.get(language, SYSTEM_PROMPTS["en-US"])

    prompt = ChatPromptTemplate.from_messages([
        ("system", system_prompt),
        ("human", "{question}")
    ])

    return prompt | llm | output_parser

# ----------------------------------
# CHAT API
# ----------------------------------
@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        message = data.get("message", "").strip()
        language = data.get("language", "en-US")

        if not message:
            return jsonify({
                "response": "Please enter a valid message."
            }), 400

        chain = build_chain(language)
        response = chain.invoke({"question": message})

        return jsonify({
            "response": response
        })

    except Exception as e:
        print("Backend Error:", e)
        return jsonify({
            "response": "⚠️ Server error. Please try again."
        }), 500

# ----------------------------------
# RUN SERVER
# ----------------------------------
if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
