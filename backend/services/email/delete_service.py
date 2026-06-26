from bson import ObjectId

def delete_permanent_service(data, db):
    emails = db["emails"]
    email_id = data.get("email_id")
    owner = data.get("owner")

    if not email_id or not owner:
        return {
            "response": {"error": "Missing fields"},
            "status": 400
        }

    result = emails.delete_one({
        "_id": ObjectId(email_id),
        "owner": owner
    })

    if result.deleted_count == 0:
        return {
            "response": {"error": "Email not found"},
            "status": 404
        }

    return {
        "response": {"message": "Deleted permanently"},
        "status": 200
    }
