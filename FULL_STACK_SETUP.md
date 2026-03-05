# HealthAI Full Stack Setup Guide

This guide will help you set up and run both the backend and frontend of the HealthAI chatbot.

## Project Structure

```
st/
├── app.py                     # Flask backend
├── db.py                      # MongoDB connection
├── chatbot.py                 # Chatbot logic
├── whatsapp_handler.py        # Twilio integration
├── translator.py              # Translation service
├── requirements.txt           # Python dependencies
├── .env.example               # Backend env template
├── test_setup.py              # Backend verification
├── README.md                  # Backend documentation
└── frontend/                  # React frontend
    ├── package.json
    ├── src/
    ├── public/
    ├── tailwind.config.js
    ├── .env
    └── README.md
```

## Prerequisites

- Python 3.8+
- Node.js 14+ with npm
- MongoDB (local or cloud)
- Twilio Account (WhatsApp API)
- Google Cloud Account (optional, for translation)

## Step 1: Backend Setup

### 1.1 Install Python Dependencies

```bash
cd st/
pip install -r requirements.txt
```

### 1.2 Configure Environment

```bash
cp .env.example .env
# Edit .env with your credentials:
# - MONGODB_URI
# - TWILIO_ACCOUNT_SID
# - TWILIO_AUTH_TOKEN
# - TWILIO_WHATSAPP_NUMBER
```

### 1.3 Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas (Cloud):**
- Already configured in `.env` with connection string

### 1.4 Verify Backend Setup

```bash
python test_setup.py
```

Expected output:
```
✅ All tests passed! Your setup is ready to go.
```

### 1.5 Start Flask Server

```bash
python app.py
```

You should see:
```
 * Running on http://localhost:5000
```

**The Flask server must be running for the frontend to work!**

## Step 2: Frontend Setup

### 2.1 Install Node Dependencies

```bash
cd frontend/
npm install
```

This will install:
- React 18
- React Router DOM
- Tailwind CSS
- Axios (for API calls)

### 2.2 Configure Frontend

The `.env` file is already configured to connect to `http://localhost:5000`

If your backend is on a different URL, edit `.env`:
```
REACT_APP_API_URL=http://your-backend-url:5000
```

### 2.3 Start React Development Server

```bash
npm start
```

This will open http://localhost:3000 automatically.

## Running Both Together (Recommended Setup)

### Terminal 1: Backend
```bash
cd st/
python app.py
```

### Terminal 2: Frontend
```bash
cd st/frontend/
npm start
```

### Terminal 3: MongoDB (if local)
```bash
mongod
```

Once both are running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Database**: mongodb://localhost:27017

## Testing the Application

### Test Home Page
Visit http://localhost:3000 - You should see the HealthAI landing page

### Test Chat Interface
1. Click "Start Chat" button
2. Type a message: "Tell me about dengue symptoms"
3. You should get a response from the chatbot

### Test Disease Info Page
1. Click navigation or go to http://localhost:3000/diseases
2. Select different diseases to see their information

## Troubleshooting

### Frontend Can't Connect to Backend
```
Error: Backend API not available
```

**Solution:**
1. Ensure Flask server is running on port 5000
2. Check `REACT_APP_API_URL` in `frontend/.env`
3. Check browser console (F12) for CORS errors
4. Verify firewall isn't blocking port 5000

### Chat Not Responding
**Solution:**
1. Check MongoDB is running (`mongod`)
2. Run `python test_setup.py` to verify backend
3. Check Flask console for errors
4. Verify Twilio credentials in `.env`

### Port Already in Use
```
Error: Port 5000 is already in use
```

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Node Modules Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## API Integration

The frontend communicates with the backend via:

### POST /whatsapp
Sends a message and gets a response
```javascript
const response = await fetch('http://localhost:5000/whatsapp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({
    Body: 'Tell me about dengue',
    From: 'web:user',
  }),
});
```

### GET /health
Health check endpoint
```javascript
const response = await fetch('http://localhost:5000/health');
const data = await response.json();
```

## Building for Production

### Frontend Build
```bash
cd frontend/
npm run build
```

Creates optimized build in `frontend/build/` folder

### Backend Production
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Deployment Options

### Vercel (Frontend)
```bash
cd frontend/
npm install -g vercel
vercel
```

### Heroku (Backend)
```bash
heroku create your-app-name
git push heroku main
```

### Docker
Create a `docker-compose.yml` to run both services together (advanced)

## Development Tips

1. **Hot Reload**: Frontend automatically reloads on file changes
2. **Backend Restart**: Flask needs manual restart after code changes
3. **Database**: MongoDB doesn't need restart, changes persist automatically
4. **Logs**: Check browser console (F12) for frontend errors
5. **API Logs**: Check Flask terminal for backend errors

## Security Checklist

Before deploying:
- [ ] Change default MongoDB credentials
- [ ] Rotate Twilio API keys
- [ ] Enable HTTPS for production
- [ ] Set secure cookies
- [ ] Add rate limiting
- [ ] Implement authentication
- [ ] Validate all user inputs
- [ ] Use environment variables for secrets

## Next Steps

1. ✅ Set up both backend and frontend
2. ✅ Test the chat functionality
3. 🔄 Customize disease database in MongoDB
4. 🔄 Add more health alerts
5. 🔄 Deploy to production

## Resources

- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Twilio WhatsApp API](https://www.twilio.com/docs/whatsapp)

---

**Happy building! 🚀**
