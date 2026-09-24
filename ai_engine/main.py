
from flask import Flask, request, jsonify #flask help start the server.
from dotenv import load_dotenv
import os
from google import genai
from google.genai.errors import APIError  # Import Gemini API error handler

#load dotenv to the environment
load_dotenv()
google_api_key = os.getenv("GEMINI_API_KEY")

#call the ai to check it's api_key
client = genai.Client(api_key=google_api_key)


app = Flask(__name__)

#route that go connects to inorder to be able to send the message from the users
@app.route("/generate", methods=["POST"])
def generate():
    #getting the message that has been sent by GO, in json format
    data = request.get_json()
    if not data or "message" not in data:
        return jsonify({"status": "error", "reply": "Invalid request format."}), 400
    
    incoming_message = data.get("message")
    print(f"Message from Go: {incoming_message}")

    try:
        #sending our model the verion and conversation to use to be able to produce output.
        interaction = client.models.generate_content(
            model="gemini-3.6-flash",
            contents=incoming_message,
            config={"system_instruction": """Note that this message is going to be delivered through an sms 
                    pipeline, so therefore a precise and minimum 160 or exactly 159 character 
                    response is needed for this message, also you act as (I'm your Nigerian SMS assistant. I give quick, accurate answers that fit SMS)
                    this and nothing more as introducing yourself to anyone who askes you who you're.
                    do this except triggered by some key words 
                    like [explain, elaborate, full details, expand, deepen, broad, more, ] 
                    then go futher and generate a presice and correct output of 480 max character 
                    depending on the key word trigger and the requirement for the prompt, also response 
                    should be based on the tone of the prompt given. do not include no emoji at all and special characters too 
                    just only the text output and nothing more."""}
        )

        #sending back the reply from the ai.
        ai_reply = interaction.text
        print(f"Gemini reply: {ai_reply}")

        #return the output back to GO with Json.
        return jsonify({"status": "success", "reply": ai_reply})
    
    except APIError as e:
        print(f"Gemini API Error: {e}")
        # When Gemini hits a 503 or quota error, catch it and send JSON back to Go
        return jsonify({
            "status": "error",
            "reply": "AI service is temporarily busy. Please try again in a few moments."
        }), 503

    except Exception as e:
        print(f"Unexpected Python Error: {e}")
        return jsonify({
            "status": "error",
            "reply": "An unexpected system error occurred. Please try again later."
        }), 500 


#server and port.
if __name__ == "__main__":
    app.run(port=5000, debug=True)