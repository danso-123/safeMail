from flask import Flask
from flask_cors import CORS 
from pymongo import MongoClient
import os
from dotenv import load_dotenv

from routes.email import email_bp
from routes.auth import auth_bp

# Load variables from .env
load_dotenv()

app = Flask(__name__)

# Read CORS origins from env
cors_origins = os.getenv("CORS_ORIGINS", "*")

CORS(app, resources={r"/*": {"origins": cors_origins}})

# Connect to MongoDB using env variable
mongo_uri = os.getenv("MONGO_URI")
client = MongoClient(mongo_uri)
db_name = os.getenv("MONGO_DB_NAME")
db = client[db_name] 
app.db = db

app.register_blueprint(auth_bp)
app.register_blueprint(email_bp)

if __name__ == "__main__":
    host = os.getenv("FLASK_HOST")
    port = int(os.getenv("FLASK_PORT"))
    debug = os.getenv("FLASK_DEBUG", "False").lower() == "true"
    app.run(host=host, port=port, debug=debug)

