from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

# Load model + vectorizer
model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

@app.route("/")
def home():
    return jsonify({"message": "Spam Detection API is running!"})

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    message = data.get("message")

    if not message:
        return jsonify({"error": "No message provided"}), 400

    # Transform and predict
    x = vectorizer.transform([message])
    prediction = model.predict(x)[0]

    label = "Spam" if prediction == 1 else "Not Spam"

    return jsonify({"prediction": label})

if __name__ == "__main__":
    app.run(debug=True)

