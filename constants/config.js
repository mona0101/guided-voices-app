// Address of the Flask server (server/app.py).
// Set EXPO_PUBLIC_SERVER_URL in a .env file in the project root,
// for example your ngrok HTTPS URL or http://<your-computer-ip>:5000
export const SERVER_URL =
  process.env.EXPO_PUBLIC_SERVER_URL || 'http://localhost:5000';
