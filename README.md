# AI Public Health WhatsApp Chatbot Backend

A Flask-based backend API for a multilingual public health chatbot that integrates with WhatsApp via Twilio. The chatbot answers questions about diseases, preventive healthcare, and vaccination schedules.

## Features

- 🤖 **Disease Knowledge Base**: Answers questions about symptoms, prevention, vaccinations, and treatments
- 💬 **WhatsApp Integration**: Receive and reply to messages via Twilio WhatsApp API
- 🌍 **Multilingual Support**: Automatically detects user language and translates responses (requires Google Translate API)
- 📱 **Disease Detection**: Identifies disease names in user messages
- ⚠️ **Outbreak Alerts**: Send health alerts to users about disease outbreaks
- 📊 **Conversation Logging**: Stores all conversations in MongoDB for analytics
- 🎯 **Intent Detection**: Understands user intent (symptoms, prevention, vaccination, treatment)
- 💾 **FAQ Management**: Stores frequently asked questions for future reference

## Technology Stack

- **Framework**: Flask 3.0
- **Database**: MongoDB
- **Messaging API**: Twilio WhatsApp
- **Translation**: Google Cloud Translate API
- **Language**: Python 3.8+

## Prerequisites

- Python 3.8 or higher
- MongoDB instance (local or cloud)
- Twilio Account with WhatsApp enabled
- Google Cloud Account (for Translation API)
- ngrok (for local testing with Twilio webhooks)

## Installation

### 1. Clone and Setup

```bash
# Create a virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your credentials
# IMPORTANT: Set the following variables:
# - MONGODB_URI: Your MongoDB connection string
# - TWILIO_ACCOUNT_SID: Your Twilio account SID
# - TWILIO_AUTH_TOKEN: Your Twilio auth token
# - TWILIO_WHATSAPP_NUMBER: Your Twilio WhatsApp business number
# - GOOGLE_APPLICATION_CREDENTIALS: Path to Google Cloud service account JSON
```

### 3. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB locally (ensure MongoDB is installed)
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create a cluster at https://www.mongodb.com/cloud/atlas
- Get your connection URI and add it to `.env`

### 4. Configure Twilio

1. Go to https://www.twilio.com/console
2. Get your Account SID and Auth Token
3. Enable WhatsApp Sandbox or purchase a WhatsApp business number
4. Add the webhook URL in Twilio settings:
   - Example: `https://yourdomain.com/whatsapp` (for production)
   - For local testing: use ngrok (see below)

### 5. Configure Google Cloud Translate (Optional)

1. Create a Google Cloud project
2. Enable the Google Translate API
3. Create a service account and download the JSON key
4. Set `GOOGLE_APPLICATION_CREDENTIALS` to the path of the JSON file

## Running the Application

### Local Development (with ngrok)

```bash
# Terminal 1: Install and start ngrok
# Download from https://ngrok.com/download
ngrok http 5000

# Terminal 2: Start the Flask app
python app.py
# App runs on http://localhost:5000
```

The ngrok output will show you a public URL (like `https://abc123.ngrok.io`). Use this in Twilio webhook settings:
- Add to Twilio console: `https://abc123.ngrok.io/whatsapp`

### Production Deployment

#### AWS EC2
```bash
# SSH into your EC2 instance
# Install dependencies
python -m pip install -r requirements.txt

# Run with a production WSGI server
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

#### Google Cloud Run
```bash
gcloud run deploy public-health-chatbot \
  --source . \
  --platform managed \
  --region us-central1 \
  --set-env-vars MONGODB_URI=your_uri,TWILIO_ACCOUNT_SID=your_sid
```

#### Using Docker
```bash
# Create a Dockerfile
docker build -t public-health-chatbot .
docker run -p 5000:5000 --env-file .env public-health-chatbot
```

## API Endpoints

### 1. WhatsApp Webhook
**Endpoint**: `POST /whatsapp`

Receives incoming WhatsApp messages from Twilio and returns chatbot responses.

**Twilio Form Data**:
- `Body`: Message text
- `From`: Sender phone number (e.g., `whatsapp:+1234567890`)

**Response**: TwiML XML containing the chatbot response

**Example Test** (using curl):
```bash
curl -X POST http://localhost:5000/whatsapp \
  -d "Body=Tell me about dengue symptoms" \
  -d "From=whatsapp:+1234567890"
```

### 2. Health Alert
**Endpoint**: `POST /health-alert`

Send a disease outbreak alert to a user.

**Request Body** (JSON):
```json
{
  "user_phone": "+1234567890",
  "disease_name": "dengue",
  "alert_message": "Dengue cases have increased in your area. Please take precautions."
}
```

**Response**:
```json
{
  "status": "success",
  "message": "Alert sent"
}
```

**Example** (using curl):
```bash
curl -X POST http://localhost:5000/health-alert \
  -H "Content-Type: application/json" \
  -d '{
    "user_phone": "+1234567890",
    "disease_name": "dengue",
    "alert_message": "Dengue outbreak detected"
  }'
```

### 3. Health Check
**Endpoint**: `GET /health`

Check if the service is running.

**Response**:
```json
{
  "status": "healthy",
  "service": "Public Health Chatbot API"
}
```

## Project Structure

```
.
├── app.py                 # Flask application and routes
├── db.py                  # MongoDB connection and initialization
├── chatbot.py             # Chatbot logic and disease knowledge base
├── whatsapp_handler.py    # Twilio WhatsApp integration
├── translator.py          # Multilingual translation support
├── requirements.txt       # Python dependencies
├── .env.example           # Environment configuration template
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## Supported Diseases

The knowledge base includes:
- **Dengue**: Symptoms, prevention, treatment
- **Malaria**: Symptoms, prevention, vaccination
- **COVID-19**: Symptoms, prevention, vaccination, treatment
- **Measles**: Symptoms, prevention, vaccination
- **Tuberculosis**: Symptoms, prevention, vaccination, treatment

You can add more diseases by inserting documents into the MongoDB `disease_knowledge_base` collection.

## Usage Examples

### Example Conversation

**User Message**: "Tell me about covid symptoms"
```
Bot Response:
📋 Information about Covid-19:

Symptoms: fever, cough, fatigue, loss of taste/smell, difficulty breathing

Prevention: get vaccinated, wear masks, practice social distancing, maintain hygiene

Vaccination: COVID-19 vaccines are available (Pfizer, Moderna, AstraZeneca, etc.)

Treatment: Supportive care, antiviral medications available
```

### Adding Custom Diseases

```python
from db import get_database

db = get_database()

new_disease = {
    "disease": "yellow fever",
    "symptoms": ["fever", "headache", "muscle pain"],
    "prevention": ["get vaccinated", "avoid mosquito bites"],
    "vaccination": "Yellow fever vaccine recommended",
    "treatment": "Supportive care"
}

db.disease_knowledge_base.insert_one(new_disease)
```

## MongoDB Collections

### disease_knowledge_base
Stores disease information with symptoms, prevention, vaccination, and treatment details.

### conversations
Logs all user-bot conversations for analytics.

Fields:
- `user_phone`: User's phone number
- `user_message`: Original user message
- `bot_response`: Generated bot response
- `intent`: Detected user intent
- `timestamp`: When the conversation occurred
- `message_type`: Always "whatsapp"

### faqs
Stores frequently asked questions and answers.

Fields:
- `question`: FAQ question
- `answer`: FAQ answer
- `disease`: Associated disease
- `timestamp`: When FAQ was created

### outbreak_alerts
Logs health alerts sent to users.

Fields:
- `user_phone`: Recipient phone number
- `disease_name`: Disease related to alert
- `alert_message`: Alert content
- `timestamp`: When alert was sent
- `status`: Delivery status

## Troubleshooting

### MongoDB Connection Issues
```
Error: Failed to connect to MongoDB
Solution: Ensure MongoDB is running and MONGODB_URI is correct
```

### Twilio Webhook Not Receiving Messages
```
Solution:
1. Verify webhook URL is publicly accessible (use ngrok for testing)
2. Check Twilio webhook settings in console
3. Verify phone number is in Twilio sandbox or has WhatsApp enabled
```

### Translation Not Working
```
Solution:
1. Ensure GOOGLE_APPLICATION_CREDENTIALS path is correct
2. Check that Google Translate API is enabled in Google Cloud
3. Verify service account has translate.googleapis.com permissions
```

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `FLASK_ENV` | Flask environment (development/production) | No |
| `MONGODB_URI` | MongoDB connection string | Yes |
| `DB_NAME` | MongoDB database name | Yes |
| `TWILIO_ACCOUNT_SID` | Twilio account SID | Yes |
| `TWILIO_AUTH_TOKEN` | Twilio auth token | Yes |
| `TWILIO_WHATSAPP_NUMBER` | Twilio WhatsApp number | Yes |
| `GOOGLE_APPLICATION_CREDENTIALS` | Path to Google Cloud service account JSON | No |
| `GOOGLE_GEMINI_API_KEY` | Google Gemini API key (optional) | No |

## Testing

### Test Disease Detection
```bash
curl -X POST http://localhost:5000/whatsapp \
  -d "Body=what are malaria symptoms?" \
  -d "From=whatsapp:+1234567890"
```

### Test Alert System
```bash
curl -X POST http://localhost:5000/health-alert \
  -H "Content-Type: application/json" \
  -d '{
    "user_phone": "+1234567890",
    "disease_name": "malaria",
    "alert_message": "Malaria cases reported in your region"
  }'
```

## Future Enhancements

- [ ] Integrate Google Gemini API for advanced AI responses
- [ ] Add image/document support in messages
- [ ] Implement user feedback system
- [ ] Add multi-language prompts in knowledge base
- [ ] Create admin dashboard for managing alerts and FAQs
- [ ] Implement appointment scheduling with healthcare providers
- [ ] Add SMS fallback support alongside WhatsApp

## License

MIT License - Feel free to modify and distribute

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review logs using `logger.info()`
3. Consult API documentation in this README
4. Open an issue on the project repository

---

**Built with ❤️ for Public Health**
