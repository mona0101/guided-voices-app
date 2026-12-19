<div align="center">

# 🗣️ Guided Voices

**An AI-powered mobile app that helps parents support children with speech and language difficulties at home.**

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Azure](https://img.shields.io/badge/Microsoft_Azure-0078D4?style=for-the-badge)
![Azure OpenAI](https://img.shields.io/badge/Azure_OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)
![Azure AI Search](https://img.shields.io/badge/Azure_AI_Search-0078D4?style=for-the-badge)
![Azure AI Speech](https://img.shields.io/badge/Azure_AI_Speech-0078D4?style=for-the-badge)
![RAG](https://img.shields.io/badge/RAG-FF6F00?style=for-the-badge)

**Top 10 of 80 teams** in the national AI competition **Athka U**, organized by **SDAIA** in partnership with **Microsoft**.
[Read about the competition (Saudi Press Agency)](https://www.spa.gov.sa/N2262185)

</div>

---

## About

Many children with speech and language difficulties, including children with autism, need daily practice, but parents often don't know how to help between therapy sessions.

**Guided Voices** gives parents an AI assistant they can ask for advice, plus guided activities where the child practices speaking and the parent receives simple feedback.

> **Status:** hackathon prototype. It runs locally (Expo app + Flask server) and is not deployed.

## Features

| Feature | What it does |
|---|---|
| **Parent assistant (RAG chatbot)** | Parents ask questions such as *"How can I encourage my child to communicate more?"* Answers come from Azure OpenAI, grounded on a speech-therapy knowledge base in Azure AI Search. |
| **Visual learning with voice feedback** | The app generates a picture, the child describes it out loud, the recording is transcribed with Azure AI Speech, and the model compares what the child said with the picture to give the parent short feedback and tips. |
| **Custom activities** | Parents choose a topic and an activity type (for example sentence formation) and get a ready practice activity. |

## How it works

```mermaid
flowchart LR
    A[React Native app<br/>Expo] -->|HTTPS| B[Flask server<br/>server/app.py]
    B -->|/ask| C[Azure OpenAI<br/>+ Azure AI Search<br/>RAG]
    B -->|/generate-image| D[Azure OpenAI<br/>image model]
    B -->|/upload + /analyze| E[Azure AI Speech<br/>speech-to-text]
    E --> F[Azure OpenAI<br/>feedback for parent]
    B -->|/create_activity| G[Azure OpenAI<br/>activities]
```

## Project structure

```
guided-voices-app/
├── app/              # App screens (Expo Router)
│   ├── ai/           # Chat, activities, visual learning + voice
│   └── auth/         # Welcome, sign-up and profile screens
├── assets/           # Images, icons and fonts
├── constants/
│   └── config.js     # Server address (EXPO_PUBLIC_SERVER_URL)
└── server/
    ├── app.py        # Flask API (chat, image, speech, activities)
    ├── requirements.txt
    └── .env.example  # Azure settings template
```

## Getting started

### 1. Server

```bash
cd server
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env           # then add your own Azure keys
python app.py                  # runs on port 5000
```

To reach the server from a phone, expose port 5000 (for example with ngrok) or use your computer's local IP on the same Wi-Fi.

### 2. App

```bash
npm install
cp .env.example .env           # set EXPO_PUBLIC_SERVER_URL to the server address
npx expo start
```

Open it with **Expo Go** on your phone or with an emulator.

## Limitations

- Recordings are saved under one file name, so the server handles one user at a time.
- Chat history is kept in server memory and is lost on restart.
- Sign-up and login screens are UI only; there is no real authentication yet.
- The accuracy of speech-to-text and feedback on children's speech has not been formally evaluated.

## Next steps

- [ ] Evaluate speech-to-text accuracy on children's speech and the quality of the feedback
- [ ] Per-user storage for recordings and chat history
- [ ] Real authentication and a deployed backend

## Team

<sub>
<b>Muna Dini</b>: Led the app's technical development in React Native and built its AI features, including the chatbot and a voice feature that helps children improve their pronunciation.<br>
<b>Shahad Altarteer</b>: UI/UX design, visual theme and logo.<br>
<b>Dana Alzahrani</b>: Azure setup and APIs, content and expert outreach (connected the team with a speech therapist and gathered reference material), and the Business Model Canvas.<br>
<b>Jana Alzubaidi</b>: Contributed to shaping the project ideation and presentation.
</sub>
