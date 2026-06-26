import os
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "..", "ml", "svm_spam_model.pkl")
VEC_PATH = os.path.join(BASE_DIR, "..", "ml", "tfidf_vectorizer.pkl")

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VEC_PATH)

def predict_spam(text: str) -> bool:
    vector = vectorizer.transform([text])
    prediction = model.predict(vector)[0]
    return bool(prediction)
