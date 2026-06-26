def get_inbox_service(user_email, db):
    emails = db["emails"]

    inbox = list(emails.find({
        "owner": user_email,
        "direction": "inbox",
        "deleted": False
    }))

    for e in inbox:
        e["_id"] = str(e["_id"])
        e["timestamp"] = e["timestamp"].isoformat()

    return inbox


def get_sent_service(user_email, db):
    emails = db["emails"]

    sent = list(emails.find({
        "owner": user_email,
        "direction": "sent",
        "deleted": False
    }))

    for e in sent:
        e["_id"] = str(e["_id"])
        e["timestamp"] = e["timestamp"].isoformat()

    return sent
