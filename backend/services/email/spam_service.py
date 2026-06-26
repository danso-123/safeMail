from bson import ObjectId

def get_spam_service(user_email, db):
    emails = db["emails"]

    spam = list(emails.find({
        "owner": user_email,
        "direction": "spam",
        "deleted": False
    }))

    for e in spam:
        e["_id"] = str(e["_id"])
        e["timestamp"] = e["timestamp"].isoformat()

    return spam


def mark_as_spam_service(data, db):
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
        {"$set": {"direction": "spam", "label": 1}}
    )

    if result.matched_count == 0:
        return {
            "response": {"error": "Email not found"},
            "status": 404
        }

    return {
        "response": {"message": "Moved to spam"},
        "status": 200
    }


def mark_not_spam_service(data, db):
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
        {"$set": {"direction": "inbox", "label": 0}}
    )

    if result.matched_count == 0:
        return {
            "response": {"error": "Email not found"},
            "status": 404
        }

    return {
        "response": {"message": "Moved to inbox"},
        "status": 200
    }
