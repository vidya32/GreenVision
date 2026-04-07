from flask import Blueprint, request, jsonify
import requests

chatbot_bp = Blueprint("chatbot", __name__)

API_KEY = "API KEY"

# 🧠 MEMORY STORE
chat_history = []

@chatbot_bp.route("/chatbot", methods=["POST"])
def chatbot():
    global chat_history

    try:
        user_message = request.json.get("message")

        # 👉 Add user message
        chat_history.append({
            "role": "user",
            "content": user_message
        })

        # 👉 Keep last 6 messages
        chat_history = chat_history[-6:]

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {API_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "model": "openai/gpt-3.5-turbo",
                "messages": [
                    {
                        "role": "system",
                        "content": """
You are an intelligent AI assistant for waste management and sustainability 🌱

Your job:
- Answer clearly and naturally like a helpful assistant
- DO NOT always follow same format

Guidelines:
👉 If question is simple → give short explanation
👉 If question needs steps → give numbered steps
👉 If helpful → include bullet points
👉 If concept → explain with examples
👉 Add emojis where suitable (♻️ 🌍 ⚠️)

Tone:
- Friendly
- Smart
- Clean formatting
- Easy to read

IMPORTANT:
Do NOT force sections like "Steps" or "Tips" unless needed.

Examples:

Q: What is waste?
→ Simple explanation

Q: How to dispose plastic?
→ Steps + tips

Q: Why recycling important?
→ Explanation + points

Make response feel natural, not robotic.
"""
                    }
                ] + chat_history
            }
        )

        data = response.json()
        print("FULL:", data)

        if "choices" not in data:
            return jsonify({"reply": "AI not available right now"})

        reply = data["choices"][0]["message"]["content"]

        # 🔥 CLEAN TEXT
        reply = reply.replace("**", "").strip()

        # 👉 Save bot reply
        chat_history.append({
            "role": "assistant",
            "content": reply
        })

        return jsonify({"reply": reply})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"reply": "Server error"}), 500