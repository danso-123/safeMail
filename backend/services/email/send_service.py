from datetime import datetime
# from spam_service import predict_spam
from utils.spam import predict_spam

def send_email_service(data, db):
    emails = db["emails"]

    sender = data.get("sender")
    receiver = data.get("receiver")
    subject = data.get("subject")
    body = data.get("body")

    if not sender or not receiver or not subject or not body:
        return {
            "response": {"error": "Missing fields"},
            "status": 400
        }

    label = predict_spam(body)
    timestamp = datetime.utcnow()

    receiver_doc = {
        "owner": receiver,
        "other": sender,
        "direction": "spam" if label == 1 else "inbox",
        "subject": subject,
        "body": body,
        "timestamp": timestamp,
        "label": label,
        "deleted": False
    }

    sender_doc = {
        "owner": sender,
        "other": receiver,
        "direction": "sent",
        "subject": subject,
        "body": body,
        "timestamp": timestamp,
        "deleted": False
    }

    emails.insert_one(receiver_doc)
    emails.insert_one(sender_doc)

    return {
        "response": {"message": "Email sent", "label": label},
        "status": 201
    }
