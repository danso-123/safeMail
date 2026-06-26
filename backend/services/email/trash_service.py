from bson import ObjectId

def move_to_trash_service(data, db):
    emails = db["emails"]
    email_id = data.get("email_id")
    owner = data.get("owner")

    if not email_id or not owner:
        return {
            "response": {"error": "Missing fields"},
            "status": 400
        }

    result = emails.update_one(
        {"_id": ObjectId(email_id), "owner": owner},
        {"$set": {"deleted": True}}
    )

    if result.matched_count == 0:
        return {
            "response": {"error": "Email not found"},
            "status": 404
        }

    return {
        "response": {"message": "Moved to trash"},
        "status": 200
    }


def get_trash_service(user_email, db):
    emails = db["emails"]

    trash = list(emails.find({
        "owner": user_email,
        "deleted": True
    }))

    for e in trash:
        e["_id"] = str(e["_id"])
        e["timestamp"] = e["timestamp"].isoformat()

    return trash
