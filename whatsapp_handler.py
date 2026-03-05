import os
import logging
from typing import Dict, List
from twilio.rest import Client
from chatbot import get_chatbot_response
from db import get_database
from datetime import datetime

logger = logging.getLogger(__name__)

# Initialize Twilio client
TWILIO_ACCOUNT_SID = os.getenv('TWILIO_ACCOUNT_SID')
TWILIO_AUTH_TOKEN = os.getenv('TWILIO_AUTH_TOKEN')
TWILIO_WHATSAPP_NUMBER = os.getenv('TWILIO_WHATSAPP_NUMBER', 'whatsapp:+14155552671')

if TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN:
    twilio_client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
else:
    twilio_client = None
    logger.warning("Twilio credentials not configured. WhatsApp integration will not work.")


def log_conversation(user_phone: str, user_message: str, bot_response: str, intent: str = None):
    """
    Log conversations to MongoDB for analytics.
    """
    try:
        db = get_database()
        conversations_collection = db.conversations

        conversation = {
            "user_phone": user_phone,
            "user_message": user_message,
            "bot_response": bot_response,
            "intent": intent,
            "timestamp": datetime.now(),
            "message_type": "whatsapp"
        }

        conversations_collection.insert_one(conversation)
        logger.info(f"Conversation logged for {user_phone}")

    except Exception as e:
        logger.error(f"Error logging conversation: {str(e)}")


def handle_whatsapp_message(user_message: str, sender_phone: str) -> str:
    """
    Main handler for incoming WhatsApp messages.
    Processes the message, generates response, and logs the conversation.
    """
    try:
        logger.info(f"Processing message from {sender_phone}: {user_message}")

        # Get chatbot response
        bot_response = get_chatbot_response(user_message)

        # Log the conversation
        log_conversation(sender_phone, user_message, bot_response)

        return bot_response

    except Exception as e:
        logger.error(f"Error handling WhatsApp message: {str(e)}")
        return "Sorry, I encountered an error processing your message. Please try again."


def send_whatsapp_message(recipient_phone: str, message_text: str) -> bool:
    """
    Send a WhatsApp message using Twilio.
    recipient_phone should be in format like '+1234567890'
    """
    try:
        if not twilio_client:
            logger.error("Twilio client not configured")
            return False

        # Format phone number for WhatsApp
        if not recipient_phone.startswith('whatsapp:'):
            recipient_phone = f'whatsapp:{recipient_phone}'

        message = twilio_client.messages.create(
            body=message_text,
            from_=TWILIO_WHATSAPP_NUMBER,
            to=recipient_phone
        )

        logger.info(f"WhatsApp message sent to {recipient_phone}, SID: {message.sid}")
        return True

    except Exception as e:
        logger.error(f"Error sending WhatsApp message to {recipient_phone}: {str(e)}")
        return False


def send_outbreak_alert(user_phone: str, disease_name: str, alert_message: str) -> bool:
    """
    Send a disease outbreak alert to a user via WhatsApp.
    """
    try:
        # Format the alert message
        full_message = f"⚠️ HEALTH ALERT - {disease_name.upper()}\n\n{alert_message}\n\n" \
                      f"If you have symptoms or concerns, please contact your local health department."

        # Send the message
        success = send_whatsapp_message(user_phone, full_message)

        if success:
            # Log the alert in the database
            db = get_database()
            alerts_collection = db.outbreak_alerts

            alert_log = {
                "user_phone": user_phone,
                "disease_name": disease_name,
                "alert_message": alert_message,
                "timestamp": datetime.now(),
                "status": "sent"
            }

            alerts_collection.insert_one(alert_log)
            logger.info(f"Outbreak alert logged for {user_phone}")

        return success

    except Exception as e:
        logger.error(f"Error sending outbreak alert: {str(e)}")
        return False


def broadcast_health_alert(disease_name: str, alert_message: str, user_phones: list) -> Dict[str, int]:
    """
    Broadcast a health alert to multiple users.
    Returns a dictionary with success and failure counts.
    """
    results = {
        "total": len(user_phones),
        "success": 0,
        "failed": 0
    }

    try:
        for phone in user_phones:
            if send_outbreak_alert(phone, disease_name, alert_message):
                results["success"] += 1
            else:
                results["failed"] += 1

        logger.info(f"Broadcast alert sent - Success: {results['success']}, Failed: {results['failed']}")

    except Exception as e:
        logger.error(f"Error broadcasting health alert: {str(e)}")

    return results


def get_conversation_history(user_phone: str, limit: int = 10) -> list:
    """
    Retrieve conversation history for a user.
    """
    try:
        db = get_database()
        conversations_collection = db.conversations

        history = list(conversations_collection.find(
            {"user_phone": user_phone},
            sort=[("timestamp", -1)],
            limit=limit
        ))

        return history

    except Exception as e:
        logger.error(f"Error retrieving conversation history: {str(e)}")
        return []
