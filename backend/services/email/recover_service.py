from bson import ObjectId

def recover_email_service(db, email_id, owner):
    """
    Recover a deleted email by setting 'deleted' to False
    Returns True if email was recovered, False if not found
    """
    emails = db["emails"]

    result = emails.update_one(
        {"_id": ObjectId(email_id), "owner": owner},
        {"$set": {"deleted": False}}
    )

    return result.matched_count > 0
