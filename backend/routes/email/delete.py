from flask import request, jsonify, current_app
from . import email_bp
from services.email.delete_service import delete_permanent_service

@email_bp.route("/delete-permanent", methods=["POST"])
def delete_permanent():
    try:
        data = request.json
        result = delete_permanent_service(data, current_app.db)
        return jsonify(result["response"]), result["status"]
    except Exception as e:
        return jsonify({"error": str(e)}), 500
