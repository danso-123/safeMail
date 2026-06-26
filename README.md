SAFE MAIL – AI Powered Email Spam Detection System

Project Overview

Safe Mail is a full-stack AI-powered email management web application that provides real-time spam detection using Machine Learning. It allows users to send, receive, organize emails, and automatically classify spam using an ML model trained on real-world datasets.

The system combines a modern frontend, a secure backend, and a trained machine learning model integrated into the email workflow.

---

Key Features

User Authentication (Login / Signup)
Compose, Send, Receive Emails
Inbox, Sent, Spam, Trash, Drafts system
Real-time Spam Detection using ML
Email classification (Spam / Ham)
Recover & Delete Emails
Responsive and modern UI
Toast notifications for actions
Smooth animations and fast performance

---

Tech Stack

Frontend

React.js
React Router
Axios
Zustand (State Management)
Tailwind CSS
Framer Motion
React Icons / Lucide Icons
React Toast libraries

Backend

Flask (Python)
Flask-CORS
PyMongo
MongoDB
bcrypt (Password hashing)
python-dotenv

Machine Learning

Scikit-learn
NumPy
SciPy
TF-IDF Vectorizer
Linear SVM (Support Vector Machine)
Pickle (Model Serialization)

---

Machine Learning Model

The spam detection model is trained using a Kaggle spam dataset and tested on real-world email data (Enron dataset).

Workflow:

Data Collection (Spam/Ham datasets)
Text Cleaning & Preprocessing
TF-IDF Feature Extraction
Model Training using Linear SVM
Model Evaluation
Model Serialization using Pickle

Performance:

Accuracy: ~98% (Kaggle dataset)
Accuracy: ~95% (Enron dataset)

---

Dataset Used

Kaggle Spam Email Dataset
Enron Email Dataset (real-world testing)

---

Security Features

Password hashing using bcrypt
Environment variables using dotenv
Secure API handling with Flask-CORS

---

Future Improvements

JWT Authentication
Email attachments support
Real SMTP/IMAP integration
Cloud deployment (AWS / Render / Vercel)
Improved deep learning-based spam detection

---

Author

Built as a full-stack AI project combining web development and machine learning.
