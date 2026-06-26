from flask import request, jsonify, current_app
from . import email_bp
from services.email.send_service import send_email_service

@email_bp.route("/send_email", methods=["POST"])
def send_email():
    try:
        data = request.json
        result = send_email_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500
