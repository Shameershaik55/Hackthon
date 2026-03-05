import logging
import os
from typing import Optional, Dict

logger = logging.getLogger(__name__)

# Try to import Gemini API
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False
    logger.warning("Google Generative AI not installed. Using fallback responses.")

FALLBACK_RESPONSE = "I am a helpful AI assistant. How can I help you today?"

# Hardcoded disease database (fallback)
DISEASE_DATABASE = {
    "dengue": {
        "disease": "dengue",
        "symptoms": ["high fever", "headache", "joint pain", "skin rash", "muscle pain"],
        "prevention": ["avoid mosquito bites", "remove stagnant water", "use insect repellent", "wear protective clothing"],
        "vaccination": "Dengvaxia vaccine is available in some regions",
        "treatment": "Rest, fluids, and pain relief medication"
    },
    "malaria": {
        "disease": "malaria",
        "symptoms": ["fever", "chills", "sweating", "headache", "muscle aches"],
        "prevention": ["use mosquito nets", "take antimalarial medication", "use insect repellent"],
        "vaccination": "Malaria vaccine (RTS,S/Mosquirix) is available",
        "treatment": "Antimalarial drugs such as artemisinin-based combination therapy"
    },
    "covid-19": {
        "disease": "covid-19",
        "symptoms": ["fever", "cough", "fatigue", "loss of taste/smell", "difficulty breathing"],
        "prevention": ["get vaccinated", "wear masks", "practice social distancing", "maintain hygiene"],
        "vaccination": "COVID-19 vaccines are available (Pfizer, Moderna, AstraZeneca, etc.)",
        "treatment": "Supportive care, antiviral medications available"
    },
    "covid": {
        "disease": "covid-19",
        "symptoms": ["fever", "cough", "fatigue", "loss of taste/smell", "difficulty breathing"],
        "prevention": ["get vaccinated", "wear masks", "practice social distancing", "maintain hygiene"],
        "vaccination": "COVID-19 vaccines are available (Pfizer, Moderna, AstraZeneca, etc.)",
        "treatment": "Supportive care, antiviral medications available"
    },
    "measles": {
        "disease": "measles",
        "symptoms": ["high fever", "cough", "runny nose", "red eyes", "rash"],
        "prevention": ["MMR vaccination", "avoid contact with infected persons"],
        "vaccination": "MMR vaccine recommended",
        "treatment": "Vitamin A supplementation and supportive care"
    },
    "tuberculosis": {
        "disease": "tuberculosis",
        "symptoms": ["persistent cough", "chest pain", "blood in sputum", "fever", "night sweats"],
        "prevention": ["BCG vaccination for infants", "avoid prolonged exposure to infected persons"],
        "vaccination": "BCG vaccine recommended",
        "treatment": "Long-term antibiotic therapy (6+ months)"
    },
    "tb": {
        "disease": "tuberculosis",
        "symptoms": ["persistent cough", "chest pain", "blood in sputum", "fever", "night sweats"],
        "prevention": ["BCG vaccination for infants", "avoid prolonged exposure to infected persons"],
        "vaccination": "BCG vaccine recommended",
        "treatment": "Long-term antibiotic therapy (6+ months)"
    }
}

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GOOGLE_GEMINI_API_KEY', 'AIzaSyCZWUENIAJBetwBP9TUO5VOrgycYgYPd90')

if GEMINI_AVAILABLE and GEMINI_API_KEY:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        GEMINI_READY = True
        logger.info("✓ Google Gemini API configured successfully")
    except Exception as e:
        GEMINI_READY = False
        logger.error(f"Failed to configure Gemini API: {str(e)}")
else:
    GEMINI_READY = False


class PublicHealthChatbot:
    def __init__(self):
        self.gemini_model = None
        if GEMINI_READY:
            try:
                self.gemini_model = genai.GenerativeModel('gemini-flash-latest')
            except Exception as e:
                logger.error(f"Failed to initialize Gemini model: {str(e)}")
    def extract_disease_name(self, user_input: str) -> Optional[str]:
        """
        Extract disease name from user input.
        Searches for disease names in the hardcoded knowledge base.
        """
        user_input_lower = user_input.lower()

        # Direct lookup from hardcoded database
        for disease_key in DISEASE_DATABASE.keys():
            if disease_key in user_input_lower:
                return DISEASE_DATABASE[disease_key].get("disease")

        return None

    def get_disease_info(self, disease_name: str) -> Optional[Dict]:
        """
        Retrieve disease information from the hardcoded knowledge base.
        """
        disease_lower = disease_name.lower()

        # Direct lookup
        if disease_lower in DISEASE_DATABASE:
            return DISEASE_DATABASE[disease_lower]

        return None

    def generate_ai_response(self, user_input: str) -> Optional[str]:
        """
        Generate response using Google Gemini AI.
        Returns AI response or None if unavailable.
        """
        if not self.gemini_model or not GEMINI_READY:
            return None

        try:
            # Create a general AI prompt
            prompt = f"""You are a helpful and intelligent AI assistant.

User question: {user_input}

Instructions:
1. Provide accurate, helpful information on any topic requested by the user.
2. Be polite and engaging.
3. Keep the response informative and concise.
4. Answer directly, using the appropriate tone and format for the user's question.

Please provide a helpful response:"""

            response = self.gemini_model.generate_content(prompt)

            if response.text:
                return response.text
            return None

        except Exception as e:
            logger.error(f"Error generating AI response: {str(e)}")
            return None

    def detect_intentional_keywords(self, user_input: str) -> str:
        """
        Detect user intent based on keywords.
        Returns: 'symptoms', 'prevention', 'vaccination', 'treatment', or None
        """
        user_input_lower = user_input.lower()

        symptom_keywords = ['symptom', 'sign', 'feel', 'fever', 'pain', 'sick', 'ache', 'itch', 'what are', 'have']
        prevention_keywords = ['prevent', 'avoid', 'protection', 'protect', 'safe', 'how to']
        vaccination_keywords = ['vaccine', 'vaccination', 'shot', 'immunization', 'immunize']
        treatment_keywords = ['treat', 'treatment', 'medicine', 'drug', 'cure', 'remedy']

        if any(keyword in user_input_lower for keyword in symptom_keywords):
            return 'symptoms'
        elif any(keyword in user_input_lower for keyword in prevention_keywords):
            return 'prevention'
        elif any(keyword in user_input_lower for keyword in vaccination_keywords):
            return 'vaccination'
        elif any(keyword in user_input_lower for keyword in treatment_keywords):
            return 'treatment'

        return None

    def format_disease_response(self, disease_info: Dict, intent: Optional[str]) -> str:
        """
        Format disease information based on user intent.
        """
        disease_name = disease_info.get("disease", "").title()

        if intent == 'symptoms':
            symptoms = disease_info.get("symptoms", [])
            symptoms_text = ", ".join(symptoms)
            return f"📋 Symptoms of {disease_name}:\n{symptoms_text}"

        elif intent == 'prevention':
            prevention = disease_info.get("prevention", [])
            prevention_text = "\n".join([f"• {p}" for p in prevention])
            return f"🛡️ Prevention methods for {disease_name}:\n{prevention_text}"

        elif intent == 'vaccination':
            vaccination = disease_info.get("vaccination", "")
            return f"💉 Vaccination for {disease_name}:\n{vaccination}"

        elif intent == 'treatment':
            treatment = disease_info.get("treatment", "")
            return f"⚕️ Treatment for {disease_name}:\n{treatment}"

        else:
            # Default: return comprehensive information
            symptoms = disease_info.get("symptoms", [])
            prevention = disease_info.get("prevention", [])
            vaccination = disease_info.get("vaccination", "")
            treatment = disease_info.get("treatment", "")

            response = f"📋 Information about {disease_name}:\n\n"

            if symptoms:
                symptoms_text = ", ".join(symptoms)
                response += f"Symptoms: {symptoms_text}\n\n"

            if prevention:
                prevention_text = ", ".join(prevention)
                response += f"Prevention: {prevention_text}\n\n"

            if vaccination:
                response += f"Vaccination: {vaccination}\n\n"

            if treatment:
                response += f"Treatment: {treatment}"

            return response.strip()

    def detect_outbreak_keywords(self, user_input: str, disease_name: str) -> bool:
        """
        Detect if the user is asking about or reporting an outbreak.
        """
        outbreak_keywords = ['outbreak', 'epidemic', 'spread', 'cases', 'infected', 'infection']
        user_input_lower = user_input.lower()

        return any(keyword in user_input_lower for keyword in outbreak_keywords)

    def process_user_message(self, user_input: str) -> str:
        """
        Main method to process user message and generate response.
        Uses AI first, falls back to hardcoded data.
        """
        if not user_input or not user_input.strip():
            return FALLBACK_RESPONSE

        # Try Gemini AI first for any health question
        logger.info(f"Processing message with Gemini AI: {user_input}")
        ai_response = self.generate_ai_response(user_input)

        if ai_response:
            logger.info("✓ AI response generated successfully")
            return ai_response

        # Fallback to hardcoded data if AI is unavailable
        logger.info("AI unavailable, using fallback hardcoded responses")

        disease_name = self.extract_disease_name(user_input)

        if not disease_name:
            return FALLBACK_RESPONSE

        disease_info = self.get_disease_info(disease_name)

        if not disease_info:
            return f"Sorry, I don't have information about {disease_name} yet. Please try another disease."

        intent = self.detect_intentional_keywords(user_input)
        is_outbreak = self.detect_outbreak_keywords(user_input, disease_name)

        response = self.format_disease_response(disease_info, intent)

        if is_outbreak:
            response += "\n\n⚠️ For outbreak information, please contact your local health department."

        return response


def get_chatbot_response(user_message: str) -> str:
    """
    Public interface function to get chatbot response.
    Uses AI-powered responses with fallback to hardcoded data.
    """
    try:
        chatbot = PublicHealthChatbot()
        response = chatbot.process_user_message(user_message)
        return response
    except Exception as e:
        logger.error(f"Error generating chatbot response: {str(e)}")
        return "Sorry, I encountered an error processing your message. Please try again."


