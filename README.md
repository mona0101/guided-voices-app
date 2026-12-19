# Guided Voices

A mobile app prototype that helps parents support children with speech and language difficulties at home.

Team project built during the **Athka U hackathon (SDAIA & Microsoft)**, where it placed in the **top 10 of 80 teams**.

## Team

- **Muna Dini:** led the app's technical development in React Native and built its AI features, including the chatbot and a voice feature that helps children improve their pronunciation.
- **Shahad Altarteer**
- **Dana Alzahrani**
- **Jana Alzubaidi**

> Status: hackathon prototype. It runs locally (Expo app + Flask server) and is not deployed.

## What it does

- **Parent assistant (RAG chat):** parents ask questions such as "How can I encourage my child to communicate more?" The answer comes from Azure OpenAI grounded on a speech-therapy knowledge base in Azure AI Search.
- **Visual learning with voice feedback:** the app generates a picture with DALL-E. The child describes it out loud, the recording is transcribed with Azure AI Speech, and the model compares what the child said with the picture and gives the parent short feedback and tips.
- **Custom activities:** parents pick a topic and an activity type (for example sentence formation) and get a practice activity.

## How it works

```
React Native app (Expo)
        │  HTTPS
        ▼
Flask server (server/app.py)
   ├── /ask              → Azure OpenAI + Azure AI Search (RAG)
   ├── /generate-image   → Azure OpenAI image model (DALL-E)
   ├── /upload, /analyze → Azure AI Speech (speech-to-text) → Azure OpenAI feedback
   └── /create_activity  → Azure OpenAI
```

## Tech stack

React Native (Expo, Expo Router) · Python · Flask · Azure OpenAI · Azure AI Search · Azure AI Speech · DALL-E

## Run it locally

### 1. Server

```bash
cd server
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env           # then fill in your own Azure keys
python app.py                  # runs on port 5000
```

To reach the server from a phone, expose port 5000 (for example with ngrok) or use your computer's local IP on the same Wi-Fi.

### 2. App

```bash
npm install
cp .env.example .env           # set EXPO_PUBLIC_SERVER_URL to the server address
npx expo start
```

Open it with Expo Go on your phone or with an emulator.

## Limitations

- Recordings are saved under one file name, so the server handles one user at a time.
- Chat history is kept in server memory and is lost on restart.
- Sign-up and login screens are UI only; there is no real authentication yet.
- The quality of the transcription and feedback on children's speech has not been formally evaluated.

## Possible next steps

- Evaluate speech-to-text accuracy on children's speech and the quality of the feedback.
- Per-user storage for recordings and chat history.
- Real authentication and a deployed backend.
