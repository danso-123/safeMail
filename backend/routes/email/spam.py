from flask import request, jsonify, current_app
from . import email_bp
from services.email.spam_service import (get_spam_service, mark_as_spam_service, mark_not_spam_service)

@email_bp.route("/spam/<user_email>", methods=["GET"])
def get_spam(user_email):
    try:
        result = get_spam_service(user_email, current_app.db)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@email_bp.route("/mark-as-spam", methods=["POST"])
def mark_as_spam():
    try:
        data = request.json
        result = mark_as_spam_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@email_bp.route("/mark-not-spam", methods=["POST"])
def mark_not_spam():
    try:
        data = request.json
        result = mark_not_spam_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500
