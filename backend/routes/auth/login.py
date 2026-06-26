from flask import request, jsonify, current_app
from . import auth_bp

from services.auth.login_service import login_service

@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()
        result = login_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500
