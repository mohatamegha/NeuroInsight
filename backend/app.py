from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import cv2
from keras.models import load_model

from google import genai
from google.genai import types
import json

import os
from dotenv import load_dotenv

load_dotenv()  # Load environment variables from .env file

app = Flask(__name__)
CORS(app)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY")) 

# Load model once
model = load_model("model.keras")

classes = ["NonDemented", "VeryMild", "Mild", "Moderate"]


# -------------------------
# IMAGE PREPROCESSING
# -------------------------
def preprocess(file):
    img = cv2.imdecode(np.frombuffer(file.read(), np.uint8), cv2.IMREAD_GRAYSCALE)
    img = cv2.resize(img, (128, 128))
    img = img / 255.0
    img = img.reshape(1, 128, 128, 1)
    return img



def get_recommendations(prediction):
    response = client.models.generate_content(
        model="gemini-3-flash-preview",
        config=types.GenerateContentConfig(
            system_instruction="You are a medical assistant. Return STRICT JSON only."
        ),
        contents=f"""
        A patient has {prediction} Alzheimer's.

        Return JSON:
        {{
          "risk_level": "",
          "summary": "",
          "beneficial": [],
          "sleep": [],
          "avoid": [],
          "precautions": []
        }}
        """
    )

    text = response.text.strip()

    # clean markdown if present
    text = text.replace("```json", "").replace("```", "").strip()

    return json.loads(text)


# -------------------------
# PREDICT API
# -------------------------
@app.route("/predict", methods=["POST"])
def predict():
    file = request.files["file"]

    img = preprocess(file)

    pred = model.predict(img)

    class_idx = int(np.argmax(pred))
    confidence = float(np.max(pred))
    label = classes[class_idx]

    gpt_data = get_recommendations(label)

    return jsonify({"prediction": label, "confidence": confidence, "gpt": gpt_data})


# -------------------------
if __name__ == "__main__":
    app.run(debug=True)
