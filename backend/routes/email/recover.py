from flask import Blueprint, request, jsonify, current_app
from services.email.recover_service import recover_email_service

from . import email_bp

@email_bp.route("/recover-email", methods=["POST"])
def recover_email():
    data = request.json
    email_id = data.get("email_id")
    owner = data.get("owner")

    try:
        result = recover_email_service(current_app.db, email_id, owner)
        if result:
            return jsonify({"message": "Email recovered"}), 200
        else:
            return jsonify({"error": "Email not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
