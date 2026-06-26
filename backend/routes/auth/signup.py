from flask import request, jsonify, current_app
from . import auth_bp

from services.auth.signup_service import signup_service

@auth_bp.route("/signup", methods=["POST"])
def signup():
    try:
        data = request.get_json()
        result = signup_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500
