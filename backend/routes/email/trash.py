from flask import request, jsonify, current_app
from . import email_bp
from services.email.trash_service import (move_to_trash_service, get_trash_service)

@email_bp.route("/move-to-trash", methods=["POST"])
def move_to_trash():
    try:
        data = request.json
        result = move_to_trash_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@email_bp.route("/trash/<user_email>", methods=["GET"])
def get_trash(user_email):
    try:
        result = get_trash_service(user_email, current_app.db)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
