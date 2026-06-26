from flask import jsonify, current_app
from . import email_bp
from services.email.inbox_service import (get_inbox_service, get_sent_service)

@email_bp.route("/inbox/<user_email>", methods=["GET"])
def get_inbox(user_email):
    try:
        result = get_inbox_service(user_email, current_app.db)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@email_bp.route("/sent/<user_email>", methods=["GET"])
def get_sent(user_email):
    try:
        result = get_sent_service(user_email, current_app.db)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
