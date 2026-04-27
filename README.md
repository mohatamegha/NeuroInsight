# NeuroInsight: AI-Powered Alzheimer's Detection

NeuroInsight is an innovative web application that leverages artificial intelligence to analyze brain MRI scans and assess dementia risk levels. The platform provides caregivers and users with personalized recommendations, care management tools, and educational resources to support brain health.
## Why We Built NeuroInsight

We created NeuroInsight because we know firsthand how overwhelming and expensive dealing with Alzheimer's can be. Getting an MRI scan is already a huge financial burden for many families, and then having to visit multiple neurologists for consultations can be emotionally draining and financially exhausting. It's not just about the money—it's the stress of waiting for appointments, traveling back and forth, and the anxiety of not knowing what comes next.

That's why we wanted to build something that could help ease at least part of that burden. Our platform acts like consulting "one less neurologist" by providing an initial AI-powered assessment that you can use to cross-check a doctor's diagnosis, giving you more confidence in the results. But we didn't stop there—we also included features that focus on keeping the mind active and engaged, like access to articles, puzzles, and games that can make a real difference in daily life.

Plus, we made it a shared space for both the person with Alzheimer's and their caregiver. The caregiver can easily manage daily routines, track progress, and stay organized, while the user gets a supportive environment tailored to their needs. It's all about making things a little easier, a little less stressful, and a lot more hopeful.
## Features

### AI-Powered MRI Analysis
- **Upload MRI Scans**: Securely upload brain MRI images in JPEG or PNG format
- **Deep Learning Classification**: Advanced Keras/TensorFlow model classifies scans into risk categories:
  - NonDemented
  - Very Mild
  - Mild
  - Moderate
- **Confidence Scoring**: Provides prediction confidence percentages for transparency

### Personalized Recommendations
- **Gemini AI Integration**: Uses Google's Gemini AI to generate tailored advice based on risk assessment
- **Comprehensive Guidance**: Includes beneficial activities, sleep recommendations, activities to avoid, and precautions
- **Medical Assistant Mode**: AI responses are structured as a medical assistant for accuracy

### Care Management Dashboard
- **Daily Routine Cards**: Interactive cards for maintaining consistent habits, medication reminders, and activity planning
- **Caregiver/User Toggle**: Switch between caregiver and user perspectives in the interface
- **Educational Tips**: Curated tips for interacting with individuals experiencing memory challenges

### User Experience
- **Responsive Design**: Modern, clean interface built with React and Tailwind CSS
- **Secure & Private**: Emphasizes data privacy and security
- **Educational Focus**: Clearly marked as for educational purposes only, not medical diagnosis

## 🛠 Tech Stack

### Backend
- **Python 3.10+**
- **Flask**: Lightweight web framework for API endpoints
- **TensorFlow/Keras**: Deep learning framework for MRI analysis
- **OpenCV**: Image preprocessing and computer vision
- **Google Gemini AI**: Advanced language model for personalized recommendations
- **NumPy**: Numerical computing for image processing

### Frontend
- **React 19**: Modern JavaScript library for user interfaces
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **React Router DOM**: Client-side routing for single-page application
- **Axios**: HTTP client for API communication
- **React Icons**: Icon library for enhanced UI elements

### Development Tools
- **ESLint**: Code linting and formatting
- **Vite Plugins**: React and Tailwind CSS integration
- **Virtual Environment**: Isolated Python environment with TensorFlow dependencies

## Prerequisites

- **Python 3.10 or higher**
- **Node.js 18+**
- **npm or yarn package manager**
- **Google Gemini API key** (for AI recommendations)

## Installation & Setup

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Activate virtual environment:**
   ```bash
   # On Windows
   tfenv\Scripts\activate
   ```

3. **Install dependencies** (if needed):
   ```bash
   pip install flask flask-cors tensorflow opencv-python numpy google-genai
   ```

4. **Set up API key:**
   - Replace the API key in `app.py` with your Google Gemini API key
   - Note: Never commit API keys to version control

5. **Run the backend server:**
   ```bash
   python app.py
   ```
   The server will start on `http://127.0.0.1:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📖 Usage

1. **Access the Dashboard**: Open the application in your browser
2. **Upload MRI Scan**: Navigate to the upload page and select a brain MRI image
3. **View Results**: Receive AI-powered risk assessment and personalized recommendations
4. **Manage Care**: Use the dashboard for routine management and caregiver tips
5. **Switch Modes**: Toggle between caregiver and user perspectives as needed

## 🏗 Project Structure

```
alzheimers/
├── backend/
│   ├── app.py                 # Flask API server
│   ├── model.keras           # Trained TensorFlow model
│   └── tfenv/                # Python virtual environment
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx    # Navigation header with mode toggle
│   │   │   └── RoutineCard.jsx # Reusable routine management card
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx # Main dashboard with care tools
│   │   │   ├── Upload.jsx    # MRI scan upload interface
│   │   │   ├── Result.jsx    # Analysis results and recommendations
│   │   │   ├── Todo.jsx      # Care management tasks (placeholder)
│   │   │   └── Layout.jsx    # Page layout wrapper
│   │   ├── App.jsx           # Main application component
│   │   ├── main.jsx          # Application entry point
│   │   ├── index.css         # Global styles
│   │   └── App.css           # Component styles
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── index.html            # HTML template
│   └── eslint.config.js      # ESLint configuration
└── README.md                 # Project documentation
```

## Security & Privacy

- **Data Privacy**: Images are processed locally and not stored permanently
- **API Security**: Secure API key management 
- **Educational Use**: Application is for educational purposes only
- **Medical Disclaimer**: Not a substitute for professional medical advice


## Disclaimer

**NeuroInsight is developed for educational and research purposes only.** The AI model and recommendations provided are not intended to be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical concerns. The accuracy of the AI analysis may vary and should not be relied upon for clinical decision-making.

## Future Enhancements

We're always thinking about how we can make NeuroInsight even better for everyone involved. Here are some ideas we're excited to explore:

- **Expanded Mind-Engaging Activities**: We'd love to add more interactive content, like personalized brain games, memory exercises, and even virtual reality experiences to keep things fresh and engaging.
- **Better Integration with Healthcare Providers**: Imagine being able to securely share results with doctors or connect directly to telemedicine services—that could really streamline the process.
- **Advanced Tracking and Analytics**: More detailed progress tracking for caregivers, with insights on activity patterns, mood, and health metrics to help spot trends early.
- **Community Features**: A safe space for families to connect, share stories, and support each other—because dealing with Alzheimer's is tough, but you're not alone.
- **Mobile App Version**: Making everything accessible on the go, with push notifications for reminders and offline capabilities for those activities.
- **Multilingual Support**: Expanding to more languages so we can help families worldwide, no matter where they are.

These are just some thoughts we're kicking around. If you have ideas or feedback, we'd love to hear from you—it helps us build something that's truly useful.

---

**Built with ❤️ for brain health awareness and caregiver support**
