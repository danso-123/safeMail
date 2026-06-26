from models.user_model import find_user_by_email
from utils.security import verify_password

def login_service(data, db):
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {
            "response": {"error": "Email and password are required"},
            "status": 400
        }

    user = find_user_by_email(email, db)

    if not user:
        return {
            "response": {"error": "Invalid email or password"},
            "status": 401
        }

    if not verify_password(password, user.get("password")):
        return {
            "response": {"error": "Invalid email or password"},
            "status": 401
        }

    user_data = {
        "email": user.get("email"),
    }

    return {
        "response": {
            "message": "Login successful",
            "user": user_data
        },
        "status": 200
    }
