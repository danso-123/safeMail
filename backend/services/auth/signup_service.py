from models.user_model import find_user_by_email, create_user
from utils.security import hash_password, check_password_strength

def signup_service(data, db):
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return {
            "response": {"error": "Email and password are required"},
            "status": 400
        }

    if not check_password_strength(password):
        return {
            "response": {"error": "Password is too weak. Minimum 8 characters required."},
            "status": 400
        }

    if find_user_by_email(email, db):
        return {
            "response": {"error": "User already exists"},
            "status": 409
        }

    hashed_pw = hash_password(password)
    create_user(email, hashed_pw, db)

    return {
        "response": {"message": "User registered successfully"},
        "status": 201
    }
