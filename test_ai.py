import os
from dotenv import load_dotenv
import logging
from chatbot import get_chatbot_response, PublicHealthChatbot

load_dotenv()
logging.basicConfig(level=logging.INFO)

def test_chatbot_response():
    print("Testing API Key:", os.getenv("GOOGLE_GEMINI_API_KEY"))
    chatbot = PublicHealthChatbot()
    print("Gemini Ready:", chatbot.gemini_model is not None)
    
    question = "Who wrote the play Hamlet?"
    print(f"\nUser: {question}")
    response = chatbot.process_user_message(question)
    print(f"Chatbot: {response}")

if __name__ == "__main__":
    test_chatbot_response()
