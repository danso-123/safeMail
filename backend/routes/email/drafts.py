from flask import Blueprint, request, jsonify
from bson import ObjectId
from app import app  # make sure app is imported correctly

draft_bp = Blueprint("drafts")

# GET /api/drafts?owner=user_email
@draft_bp.route("/", methods=["GET"])
def get_drafts():
    owner = request.args.get("owner")  # get logged-in user's email from query param
    if not owner:
        return jsonify({"error": "Owner email is required"}), 400

    drafts = list(app.db.emails.find({
        "owner": owner,
        "direction": "draft",  # only drafts
        "deleted": False       # exclude deleted emails
    }).sort("timestamp", -1))  # sort by newest first

    # Convert ObjectId to string
    for draft in drafts:
        draft["_id"] = str(draft["_id"])

    return jsonify(drafts), 200

# GET /api/drafts/<draft_id>
@draft_bp.route("/<draft_id>", methods=["GET"])
def get_draft(draft_id):
    draft = app.db.emails.find_one({"_id": ObjectId(draft_id), "deleted": False})
    if not draft:
        return jsonify({"error": "Draft not found"}), 404

    draft["_id"] = str(draft["_id"])
    return jsonify(draft), 200

# DELETE /api/drafts/<draft_id>
@draft_bp.route("/<draft_id>", methods=["DELETE"])
def delete_draft(draft_id):
    result = app.db.emails.update_one(
        {"_id": ObjectId(draft_id)},
        {"$set": {"deleted": True}}
    )

    if result.matched_count == 0:
        return jsonify({"error": "Draft not found"}), 404

    return jsonify({"message": "Draft deleted successfully"}), 200
