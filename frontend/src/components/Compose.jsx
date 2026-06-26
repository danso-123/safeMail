import React, { useState } from "react";
import { Send, Mail, Type, MessageSquare, Loader2 } from "lucide-react";
import api from "../services/api";
import { toast } from "react-hot-toast";

const Compose = ({ sender }) => {
  const [receiver, setReceiver] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!receiver || !subject || !body) {
      toast.error("Please fill in all fields");
      return;
    }

    setSending(true);
    try {
      const res = await api.post("/send_email", {
        sender,
        receiver,
        subject,
        body,
      });

      toast.success("Email sent successfully!");

      // Clear fields
      setReceiver("");
      setSubject("");
      setBody("");
      
    } catch (error) {
      console.error(error);
      toast.error("Error sending email. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl">
              <Mail size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Compose Email</h2>
              <p className="text-gray-500 text-sm mt-1">Send a new message</p>
            </div>
          </div>
        </div>

        {/* Email Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="space-y-6">

            {/* From Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Mail size={16} className="text-blue-600" />
                From
              </label>
              <div className="bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-600">
                {sender}
              </div>
            </div>

            {/* To Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Mail size={16} className="text-blue-600" />
                To
              </label>
              <input
                type="email"
                placeholder="recipient@example.com"
                value={receiver}
                onChange={(e) => setReceiver(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Type size={16} className="text-blue-600" />
                Subject
              </label>
              <input
                type="text"
                placeholder="Enter email subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Body */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <MessageSquare size={16} className="text-blue-600" />
                Message
              </label>
              <textarea
                placeholder="Write your message here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={12}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSend}
                disabled={sending}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {sending ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Email
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setReceiver("");
                  setSubject("");
                  setBody("");
                }}
                disabled={sending}
                className="px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                Clear
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Compose;
