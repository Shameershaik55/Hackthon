# HealthAI Frontend

A modern React-based frontend for the AI Public Health WhatsApp Chatbot.

## Features

- 🎨 **Beautiful UI**: Modern design with Tailwind CSS matching the HealthAI brand
- 🌙 **Dark Mode**: Full dark mode support with system preference detection
- 💬 **Chat Interface**: Real-time chat with the HealthAI backend
- 📚 **Disease Database**: Browse information about major diseases
- 📱 **Responsive**: Works seamlessly on mobile, tablet, and desktop
- ⚡ **Fast**: Built with React for optimal performance
- 🔌 **API Integration**: Seamless connection with Flask backend

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── ChatPage.js
│   │   └── DiseaseInfoPage.js
│   ├── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .env
```

## Installation

### Prerequisites

- Node.js 14+ and npm installed
- Python backend running on http://localhost:5000

### Setup Steps

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at http://localhost:3000

## Configuration

### Environment Variables

Edit `.env` to configure:

```
REACT_APP_API_URL=http://localhost:5000
```

## Pages

### Home Page (`/`)
- Hero section with call-to-action
- Features overview
- Disease awareness section
- Responsive design

### Chat Page (`/chat`)
- Real-time chat interface
- Integration with Flask backend
- Message history
- Loading states and error handling
- API connection status indicator

### Disease Info Page (`/diseases`)
- Browse 5 major diseases
- Symptoms, prevention, vaccination, treatment info
- Tabbed interface for easy navigation
- Health alert system

## Building for Production

```bash
# Build optimized production bundle
npm run build

# Test production build locally
npx serve -s build
```

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
1. Connect GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `build`

### Traditional Hosting
```bash
# Build the app
npm run build

# Upload 'build' folder to your hosting service
```

## API Endpoints Used

- `GET /health` - Health check
- `POST /whatsapp` - Chat message
- `POST /health-alert` - Send alerts

## Troubleshooting

### Backend Connection Issues
- Ensure Flask server is running on port 5000
- Check CORS is enabled in Flask backend
- Verify `REACT_APP_API_URL` in `.env`

### Dark Mode Not Working
- Clear browser cache
- Check browser dark mode preference

### Chat Not Sending Messages
- Check browser console for errors
- Verify backend is responding to `/health` endpoint
- Ensure message isn't empty

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Lazy Load Routes**: Components load on demand
2. **Optimized Images**: SVG icons reduce bundle size
3. **CSS Minification**: Tailwind purges unused styles
4. **Code Splitting**: React automatically splits at route level

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - Feel free to modify and distribute

---

**Built with ❤️ for Public Health**
