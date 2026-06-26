import React, { useEffect, useState } from "react";
import { Send, Clock, User, Loader2, SendHorizonal, CheckCircle, Trash2 } from "lucide-react";
import api from "../services/api";
// ✅ Add toast import
import { toast } from "react-hot-toast";


const Sent = ({ userEmail }) => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState(null);

    // Move email to trash
  const handleMoveToTrash = async (emailId, idx) => {
    try {
      await api.post("/move-to-trash", {
        email_id: emailId,
        owner: userEmail,
      });
      setEmails(emails.filter((_, i) => i !== idx));
      // ✅ Success toast added
      toast.success("Email moved to trash");
    } catch (err) {
      console.error("Error moving email to trash:", err);
      // ❌ Error toast added
      toast.error("Failed to move email to trash");
    }
  };

  useEffect(() => { 
    if (!userEmail) return;

    const fetchSent = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/sent/${userEmail}`);
        setEmails(res.data || []);
      } catch (error) {
        console.error("Error fetching sent emails", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSent();
  }, [userEmail]);

  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    if (diffInHours < 48) return "Yesterday";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading sent emails...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-green-600 to-teal-600 p-3 rounded-xl">
              <Send size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Sent Emails</h2>
              <p className="text-gray-500 text-sm mt-1">
                {emails.length} {emails.length === 1 ? "message" : "messages"} sent
              </p>
            </div>
          </div>
        </div>

        {emails.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="bg-gradient-to-r from-green-100 to-teal-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <SendHorizonal size={48} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No sent emails yet</h3>
            <p className="text-gray-500">Emails you send will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {emails.map((mail, idx) => {
              
              // FIX: mail.other is the receiver
              const receiver = mail.other || "Unknown";
              const receiverInitial = receiver.charAt(0).toUpperCase();

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedEmail(selectedEmail === idx ? null : idx)}
                  className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border-2 ${
                    selectedEmail === idx ? "border-green-500" : "border-transparent"
                  }`}
                >
                  <div className="p-5">

                    {/* Preview */}
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-to-br from-green-500 to-teal-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{receiverInitial}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-800 text-lg truncate">
                              {mail.subject || "(No Subject)"}
                            </h3>

                            <div className="flex items-center gap-2 mt-1">
                              <User size={14} className="text-gray-400" />
                              <p className="text-sm text-gray-600 truncate">
                                To: {receiver}
                              </p>
                              <CheckCircle size={14} className="text-green-500 ml-2" />
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-gray-500 text-sm flex-shrink-0">
                            <Clock size={14} />
                            <span>{formatDate(mail.timestamp)}</span>
                          </div>
                        </div>

                        <p className={`text-gray-600 mt-3 ${selectedEmail === idx ? "" : "line-clamp-2"}`}>
                          {mail.body}
                        </p>
                      </div>
                    </div>

                    {/* Expanded */}
                    {selectedEmail === idx && (
                    <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock size={16} />
                        <span className="font-medium">
                          Sent on {new Date(mail.timestamp).toLocaleString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>

                      {/* DELETE BUTTON ON RIGHT */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveToTrash(mail._id, idx);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Trash2 size={16} />
                        Move to Trash
                      </button>
                    </div>
                  )}

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sent;
