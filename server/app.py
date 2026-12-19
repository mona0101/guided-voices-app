from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from dotenv import load_dotenv
from openai import AzureOpenAI
import json
import logging
import azure.cognitiveservices.speech as speechsdk
from datetime import datetime
from playsound import playsound
import asyncio
# Load environment variables
load_dotenv()

# Retrieve Azure OpenAI settings from environment variables
azure_oai_endpoint_img = os.getenv("AZURE_OAI_ENDPOINT_IMG")
azure_oai_key_img = os.getenv("AZURE_OAI_KEY_IMG")
azure_oai_deployment_img = os.getenv("AZURE_OAI_DEPLOYMENT_IMG")

azure_oai_endpoint = os.getenv("AZURE_OAI_ENDPOINT")
azure_oai_key = os.getenv("AZURE_OAI_KEY")
azure_oai_deployment = os.getenv("AZURE_OAI_DEPLOYMENT")
azure_search_endpoint = os.getenv("AZURE_SEARCH_ENDPOINT")
azure_search_key = os.getenv("AZURE_SEARCH_KEY")
azure_search_index = os.getenv("AZURE_SEARCH_INDEX")

speech_key = os.getenv("SPEECH_KEY")
azure_speech_region = os.getenv("SPEECH_REGION")


# Initialize the Azure OpenAI clients
client_img = AzureOpenAI(
    api_version="2024-02-01",
    api_key=azure_oai_key_img,
    azure_endpoint=azure_oai_endpoint_img
)

clientRAG = AzureOpenAI(
    base_url=f"{azure_oai_endpoint}/openai/deployments/{azure_oai_deployment}/extensions",
    api_key=azure_oai_key,
    api_version="2023-09-01-preview"
)

clientGneral = AzureOpenAI(
                azure_endpoint = azure_oai_endpoint, 
                api_key=azure_oai_key,  
                api_version="2024-02-15-preview"
                )

# Initialize Flask app
app = Flask(__name__)

# Enable CORS for all routes
CORS(app, resources={r"/*": {"origins": "*"}})

# Set up logging
logging.basicConfig(level=logging.INFO)
# Folder to store uploaded files
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)
    logging.info(f"Created upload directory: {UPLOAD_FOLDER}")
# Dictionary to store conversation history for each user
conversation_history = {}
def TranscribeCommand(audio_file_path):
    command = ''

    # Configure speech recognition
    audio_config = speechsdk.AudioConfig(filename=audio_file_path)
    speech_recognizer = speechsdk.SpeechRecognizer(speech_config, audio_config)

    # Process speech input
    speech = speech_recognizer.recognize_once_async().get()
    if speech.reason == speechsdk.ResultReason.RecognizedSpeech:
        command = speech.text
        print(command)
    else:
        print(speech.reason)
        if speech.reason == speechsdk.ResultReason.Canceled:
            cancellation = speech.cancellation_details
            print(cancellation.reason)
            print(cancellation.error_details)

    # Return the command
    return command

# Function to generate a comparison prompt between transcribed text and image description
def generate_comparison_prompt(transcribed_text, image_description):
    try:
        # Construct the comparison prompt
       
        prompt = f"""
        You are analyzing a child's speech related to an image description.
        Here is the information:
        - Image description: {image_description}
        - Child's speech: {transcribed_text}

        Provide concise feedback for the parent:
        1. Is the child's speech accurate, related, or unrelated to the image?
        2. Keep the feedback simple and clear.
        3. Include tips.
        4. Respond in 1-2 sentences.
        """
        
        # Send the prompt to ChatGPT
        response = clientGneral.chat.completions.create(
            model=azure_oai_deployment,  # Replace with your model deployment name
            temperature=0.7,
            max_tokens=500,
            messages=[
                {"role": "system", "content": "You are an expert in analyzing and comparing text."},
                {"role": "user", "content": prompt}
            ]
        )
        return response.choices[0].message.content
    except Exception as e:
        logging.error(f"Error in generate_comparison_prompt: {str(e)}")
        return None



# Route to handle speech-to-text conversion
@app.route('/transcribe', methods=['POST'])
def transcribe():
    try:
        # Check if the 'file' field is present
        if 'file' not in request.files:
            return jsonify({"error": "No file provided"}), 400

        file = request.files['file']  # Audio file

        # Define the file path
        audio_file_path = os.path.join(UPLOAD_FOLDER, 'recording.wav')  # Always save as recording.wav

        # Save the audio file (overwrite if it exists)
        file.save(audio_file_path)

        # Convert the audio file to text
        transcribed_text = TranscribeCommand(audio_file_path)
        if not transcribed_text:
            return jsonify({"error": "Failed to transcribe audio"}), 500

        return jsonify({
            "message": "Transcription completed successfully",
            "transcribed_text": transcribed_text
        }), 200

    except Exception as e:
        logging.error(f"Error in transcribe endpoint: {str(e)}")
        return jsonify({"error": str(e)}), 500

# Route to handle file uploads and generate comparison
@app.route('/upload', methods=['POST'])
def upload_file():
    try:
        # Check if the 'file' and 'description' fields are present
        if 'file' not in request.files or 'description' not in request.form:
            return jsonify({"error": "Missing file or description"}), 400

        file = request.files['file']  # Audio file
        description = request.form['description']  # Image description

        # Define the file paths
        audio_file_path = os.path.join(UPLOAD_FOLDER, 'recording.wav')  # Always save as recording.wav
        description_file_path = os.path.join(UPLOAD_FOLDER, 'description.txt')  # Always save as description.txt

        # Save the audio file (overwrite if it exists)
        file.save(audio_file_path)

        # Save the description (overwrite if it exists)
        with open(description_file_path, 'w') as f:
            f.write(description)

        return jsonify({
            "message": "File and description saved successfully",
            "audio_file_path": audio_file_path,
            "description_file_path": description_file_path
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Home route
@app.route('/home', methods=['GET'])
def home():
    return jsonify({"message": "Welcome to Speech Therapy Assistant and Image Generator!"})

# Route to generate images
@app.route('/generate-image', methods=['POST'])
def generate_image():
    data = request.get_json()
    parent_input  = data.get('prompt')
    if not parent_input:
        return jsonify({"error": "Prompt is required!"}), 400

    try:
        # Generate the image
       
        result = client_img.images.generate(
            model=azure_oai_deployment_img,
            prompt=parent_input,
            n=1,
            size="1024x1024"  # Specify the size of the image
        )
        
        # Log the result for debugging
        logging.info(f"Image generation result: {result}")

        # Parse the result to get the revised prompt and image URL
        json_response = json.loads(result.model_dump_json())
        revised_prompt = json_response["data"][0]["revised_prompt"]  # Extract revised prompt
        image_url = json_response["data"][0]["url"]  # Extract image URL

        # Return both the revised prompt and image URL
        return jsonify({
            "revised_prompt": revised_prompt,
            "image_url": image_url
        })
    except Exception as e:
        logging.error(f"Error generating image: {str(e)}")
        return jsonify({"error": str(e)}), 500
# Route to handle speech therapy queries
@app.route('/ask', methods=['POST'])
def ask():
    data = request.json
    user_input = data.get('user_input', '')
    user_id = data.get('user_id', '')

    if not user_input or not user_id:
        return jsonify({"error": "Both user_input and user_id are required!"}), 400

    # Initialize conversation history for the user if it doesn't exist
    if user_id not in conversation_history:
        conversation_history[user_id] = []

    # Add the new user input to the conversation history
    conversation_history[user_id].append({"role": "user", "content": user_input})

    # Create the prompt with the conversation history
   
    prompt = (
        "You are an empathetic assistant helping parents of children with speech and language disorders like autism. "
        "Provide concise and focused responses without steps, lists, or extra elaboration unless explicitly requested. "
        "Respond directly and clearly to the question:"
    )



    # Combine the prompt with the conversation history
    messages = [{"role": "system", "content": prompt}] + conversation_history[user_id]

    extension_config = {
        "dataSources": [
            {
                "type": "AzureCognitiveSearch",
                "parameters": {
                    "endpoint": azure_search_endpoint,
                    "key": azure_search_key,
                    "indexName": azure_search_index,
                }
            }
        ]
    }

    try:
        response = clientRAG.chat.completions.create(
            model=azure_oai_deployment,
            temperature=0.5,
            max_tokens=150,  # Kept reasonable for concise responses
            messages=messages,
            extra_body=extension_config
        )
        bot_response = response.choices[0].message.content

        # Add the bot's response to the conversation history
        conversation_history[user_id].append({"role": "assistant", "content": bot_response})

        return jsonify({"response": bot_response})

    except Exception as e:
        logging.error(f"Error in ask endpoint: {str(e)}")
        return jsonify({"error": "An error occurred while processing your request."}), 500

# Route to create activities
@app.route('/create_activity', methods=['POST'])
def create_activity():
    logging.info("Received request at /create_activity")
    data = request.json
    logging.info(f"Request data: {data}")

    topic = data.get('topic', '')
    activity_type = data.get('activity_type', '')

    if not topic or not activity_type:
        logging.error("Topic and activity type are required!")
        return jsonify({"error": "Topic and activity type are required!"}), 400

    if activity_type.lower() == "story":
        activity_prompt = (
            f"Create a short and engaging story (max 150 words) for a child related to {topic}. "
            "Include concise step-by-step guidance for parents to narrate the story."
        )
    else:
        activity_prompt = (
            f"Create a {activity_type.lower()} activity for one child related to {topic}. "
            "Keep it concise (max 150 words) and include clear, simple steps for the parent to follow."
        )

    try:
        response = clientGneral.chat.completions.create(
            model=azure_oai_deployment,
            temperature=0.7,
            max_tokens=200,
            messages=[
                {"role": "system", "content": "You are an expert in creating concise and engaging activities for children."},
                {"role": "user", "content": activity_prompt}
            ],
        )
        activity_response = response.choices[0].message.content.strip()
        logging.info(f"Generated activity: {activity_response}")
        return jsonify({"activity": activity_response})

    except Exception as e:
        logging.error(f"Error in create_activity endpoint: {str(e)}")
        return jsonify({"error": "An error occurred while creating the activity."}), 500




@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        # Define the file paths (hardcoded or from environment/config)
        audio_file_path = os.path.join(UPLOAD_FOLDER, 'recording.wav')  # Path to the audio file
        description_file_path = os.path.join(UPLOAD_FOLDER, 'description.txt')  # Path to the description file

        # Check if the files exist
        if not os.path.exists(audio_file_path):
            return jsonify({"error": "Audio file not found"}), 404
        if not os.path.exists(description_file_path):
            return jsonify({"error": "Description file not found"}), 404

        # Log the file paths for debugging
        logging.info(f"Audio file path: {audio_file_path}")
        logging.info(f"Description file path: {description_file_path}")

        # Convert the audio file to text
        transcribed_text = TranscribeCommand(audio_file_path)
        if not transcribed_text:
            return jsonify({"error": "Failed to transcribe audio"}), 500

        # Read the description file
        with open(description_file_path, 'r') as f:
            description = f.read()

        # Generate a comparison prompt using Azure OpenAI
        comparison_prompt = generate_comparison_prompt(transcribed_text, description)
        if not comparison_prompt:
            return jsonify({"error": "Failed to generate comparison prompt"}), 500

        return jsonify({
            "message": "Analysis completed successfully",
            "transcribed_text": transcribed_text,
            "comparison_prompt": comparison_prompt
        }), 200

    except Exception as e:
        logging.error(f"Error in analyze endpoint: {str(e)}")
        return jsonify({"error": str(e)}), 500




def main():
    try:
        global speech_config

        # Get Configuration Settings
        load_dotenv()
        ai_key = os.getenv('SPEECH_KEY')
        ai_region = os.getenv('SPEECH_REGION')

        # Configure speech service
        speech_config = speechsdk.SpeechConfig(subscription=ai_key, region=ai_region)
        print('Ready to use speech service in:', speech_config.region)

    except Exception as ex:
        print(ex)

if __name__ == '__main__':
    main()
    app.run(debug=os.getenv('FLASK_DEBUG') == '1', host='0.0.0.0', port=5000)