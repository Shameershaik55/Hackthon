import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from whatsapp_handler import handle_whatsapp_message, send_outbreak_alert
from db import initialize_db
import logging

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize database connection (optional)
try:
    initialize_db()
except Exception as e:
    logger.warning(f"Database initialization failed: {str(e)}. Continuing without database.")


@app.route('/whatsapp', methods=['POST'])
def whatsapp_webhook():
    """
    Receive incoming WhatsApp messages from Twilio webhook or web clients.
    Handles both Twilio webhook requests (form data) and web requests (JSON).
    """
    try:
        # Determine if this is a Twilio webhook or web request
        if request.content_type and 'application/json' in request.content_type:
            # Web request (JSON)
            data = request.get_json()
            incoming_msg = data.get('Body', '').strip() if data else ''
            sender = data.get('From', 'web:user') if data else 'web:user'
            is_web_request = True
        else:
            # Twilio webhook request (form data)
            incoming_msg = request.form.get('Body', '').strip()
            sender = request.form.get('From', '')
            is_web_request = False

        if not incoming_msg:
            if is_web_request:
                return jsonify({'status': 'success', 'message': 'Please enter a message'}), 200
            else:
                twilio_response = """<?xml version="1.0" encoding="UTF-8"?>
                <Response>
                    <Message>Please send a message.</Message>
                </Response>"""
                return twilio_response, 200, {'Content-Type': 'application/xml'}

        # Log the incoming message
        logger.info(f"Incoming message from {sender}: {incoming_msg}")

        # Process the message and get response
        response_text = handle_whatsapp_message(incoming_msg, sender)

        # Return appropriate response format
        if is_web_request:
            # Return JSON for web clients
            return jsonify({
                'status': 'success',
                'message': response_text,
                'sender': sender,
                'timestamp': str(__import__('datetime').datetime.now())
            }), 200
        else:
            # Return TwiML for Twilio
            twilio_response = f"""<?xml version="1.0" encoding="UTF-8"?>
            <Response>
                <Message>{response_text}</Message>
            </Response>"""
            return twilio_response, 200, {'Content-Type': 'application/xml'}

    except Exception as e:
        logger.error(f"Error processing WhatsApp message: {str(e)}")
        if request.content_type and 'application/json' in request.content_type:
            return jsonify({
                'status': 'error',
                'message': f"Sorry, I encountered an error: {str(e)}"
            }), 500
        else:
            error_response = """<?xml version="1.0" encoding="UTF-8"?>
            <Response>
                <Message>Sorry, I encountered an error processing your message. Please try again.</Message>
            </Response>"""
            return error_response, 200, {'Content-Type': 'application/xml'}


@app.route('/health-alert', methods=['POST'])
def health_alert():
    """
    Send disease outbreak alerts to users.
    Expects JSON payload with: user_phone, disease_name, alert_message
    """
    try:
        data = request.get_json()

        if not data:
            return jsonify({'error': 'No data provided'}), 400

        user_phone = data.get('user_phone')
        disease_name = data.get('disease_name')
        alert_message = data.get('alert_message')

        if not all([user_phone, disease_name, alert_message]):
            return jsonify({'error': 'Missing required fields: user_phone, disease_name, alert_message'}), 400

        # Send alert via WhatsApp
        success = send_outbreak_alert(user_phone, disease_name, alert_message)

        if success:
            return jsonify({'status': 'success', 'message': 'Alert sent'}), 200
        else:
            return jsonify({'status': 'failed', 'message': 'Failed to send alert'}), 500

    except Exception as e:
        logger.error(f"Error sending health alert: {str(e)}")
        return jsonify({'error': str(e)}), 500


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint for monitoring"""
    return jsonify({'status': 'healthy', 'service': 'Public Health Chatbot API'}), 200


if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV') == 'development'
    app.run(host='0.0.0.0', port=port, debug=debug)
