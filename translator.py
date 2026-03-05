import os
import logging
from google.cloud import translate_v2
from typing import Optional

logger = logging.getLogger(__name__)

class TranslationService:
    def __init__(self):
        """Initialize Google Translate API client"""
        try:
            # Check if credentials are provided via environment variable
            if os.getenv('GOOGLE_APPLICATION_CREDENTIALS'):
                self.client = translate_v2.Client()
            else:
                logger.warning("Google Application Credentials not configured. Translation will be disabled.")
                self.client = None
        except Exception as e:
            logger.error(f"Error initializing Google Translate client: {str(e)}")
            self.client = None

    def detect_language(self, text: str) -> Optional[str]:
        """
        Detect the language of the input text.
        Returns language code (e.g., 'en', 'es', 'fr') or None if detection fails.
        """
        if not self.client or not text:
            return None

        try:
            result = self.client.detect_language(text)
            if result and len(result) > 0:
                language = result[0].get('language')
                logger.info(f"Detected language: {language}")
                return language
        except Exception as e:
            logger.error(f"Error detecting language: {str(e)}")

        return None

    def translate_text(self, text: str, source_language: Optional[str] = None,
                      target_language: str = 'en') -> str:
        """
        Translate text from source language to target language.
        If source_language is None, it will be auto-detected.
        Returns the translated text or original text if translation fails.
        """
        if not self.client or not text:
            return text

        if source_language == target_language:
            return text

        try:
            # Auto-detect source language if not provided
            if not source_language:
                source_language = self.detect_language(text)
                if not source_language:
                    return text

            # Skip translation if source and target are the same
            if source_language == target_language:
                return text

            result = self.client.translate_text(
                text,
                source_language=source_language,
                target_language=target_language
            )

            if result and 'translatedText' in result:
                translated = result['translatedText']
                logger.info(f"Translated from {source_language} to {target_language}")
                return translated

        except Exception as e:
            logger.error(f"Error translating text: {str(e)}")

        return text

    def translate_response(self, response_text: str, target_language: str) -> str:
        """
        Translate chatbot response to target language.
        """
        if target_language == 'en' or not self.client:
            return response_text

        return self.translate_text(response_text, source_language='en',
                                  target_language=target_language)


# Create a singleton instance
_translation_service = None

def get_translation_service() -> TranslationService:
    """Get or create the translation service instance"""
    global _translation_service
    if _translation_service is None:
        _translation_service = TranslationService()
    return _translation_service


def detect_user_language(user_message: str) -> Optional[str]:
    """
    Detect the language of a user message.
    """
    service = get_translation_service()
    return service.detect_language(user_message)


def translate_to_english(user_message: str, source_language: Optional[str] = None) -> str:
    """
    Translate user message to English for processing.
    """
    service = get_translation_service()
    if not source_language:
        source_language = service.detect_language(user_message)

    return service.translate_text(user_message, source_language, target_language='en')


def translate_response_to_language(response_text: str, target_language: str) -> str:
    """
    Translate chatbot response to the user's language.
    """
    if target_language == 'en':
        return response_text

    service = get_translation_service()
    return service.translate_response(response_text, target_language)


# Language code mappings
LANGUAGE_NAMES = {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'pt': 'Portuguese',
    'hi': 'Hindi',
    'ar': 'Arabic',
    'zh': 'Chinese',
    'ja': 'Japanese',
    'ru': 'Russian',
    'sw': 'Swahili'
}


def get_language_name(language_code: str) -> str:
    """Get the human-readable name of a language"""
    return LANGUAGE_NAMES.get(language_code, language_code)
