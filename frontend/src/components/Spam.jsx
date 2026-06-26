import React, { useEffect, useState } from "react";
import { ShieldOff, Clock, User, Loader2, ShieldAlert, AlertTriangle, Trash2 } from "lucide-react";
import api from "../services/api";
import useUserStore from "../store/useUserStore";
import { toast } from "react-hot-toast";

const Spam = () => {
  const user = useUserStore((state) => state.user);
  const userEmail = user?.email;

  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState(null);

  // Mark email as Not Spam
  const handleNotSpam = async (emailId, idx) => {
    try {
      await api.post("/mark-not-spam", {
        email_id: emailId,
        owner: userEmail, // Fixed: backend expects "owner"
      });
      setEmails(emails.filter((_, i) => i !== idx));
      toast.success("Email moved to inbox");
    } catch (err) {
      console.error(err);
      toast.error("Failed to mark as not spam");
    }
  };

  // Move email to Trash
  const handleDelete = async (emailId, idx) => {
    try {
      await api.post("/move-to-trash", {
        email_id: emailId,
        owner: userEmail,
      });
      setEmails(emails.filter((_, i) => i !== idx));
      toast.success("Email moved to trash");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete email");
    }
  };

  useEffect(() => {
    if (!userEmail) return;

    const fetchSpam = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/spam/${userEmail}`);
        setEmails(res.data);
      } catch (error) {
        console.error("Error fetching spam emails:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSpam();
  }, [userEmail]);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    if (diffInHours < 48) return "Yesterday";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-red-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading spam folder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-red-600 to-orange-600 p-3 rounded-xl">
              <ShieldOff size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Spam Folder</h2>
              <p className="text-gray-500 text-sm mt-1">
                {emails.length} suspicious {emails.length === 1 ? "message" : "messages"}
              </p>
            </div>
          </div>
        </div>

        {/* Warning Banner */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-4 mb-6 shadow-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle size={24} className="text-white flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-bold text-sm mb-1">Be Careful!</h3>
              <p className="text-red-50 text-sm">
                These messages have been identified as spam or potentially harmful. Avoid clicking links or downloading attachments.
              </p>
            </div>
          </div>
        </div>

        {/* Emails */}
        {emails.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldAlert size={48} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No spam detected</h3>
            <p className="text-gray-500">Your inbox is protected and clean</p>
          </div>
        ) : (
          <div className="space-y-3">
            {emails.map((mail, idx) => {
              const senderEmail = mail.other || "Unknown";
              const senderInitial = senderEmail.charAt(0).toUpperCase();

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedEmail(selectedEmail === idx ? null : idx)}
                  className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border-2 ${
                    selectedEmail === idx ? "border-red-500" : "border-red-200"
                  } relative overflow-hidden`}
                >
                  {/* Warning stripe */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 to-orange-500"></div>

                  <div className="p-5 pl-6">
                    {/* Email Preview */}
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-to-br from-red-500 to-orange-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 relative">
                        <span className="text-white font-bold text-lg">{senderInitial}</span>
                        <div className="absolute -top-1 -right-1 bg-red-600 rounded-full p-1">
                          <AlertTriangle size={12} className="text-white" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-gray-800 text-lg truncate">{mail.subject || "(No Subject)"}</h3>
                              <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                                SPAM
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User size={14} className="text-gray-400" />
                              <p className="text-sm text-gray-600 truncate">{senderEmail}</p>
                            </div>
                          </div>
                          {mail.timestamp && (
                            <div className="flex items-center gap-2 text-gray-500 text-sm flex-shrink-0">
                              <Clock size={14} />
                              <span>{formatDate(mail.timestamp)}</span>
                            </div>
                          )}
                        </div>

                        <p className={`text-gray-600 mt-3 ${selectedEmail === idx ? "" : "line-clamp-2"}`}>
                          {mail.body}
                        </p>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {selectedEmail === idx && (
                      <div className="mt-4 pt-4 border-t border-red-200 flex items-start justify-between">
                        <div className="space-y-2">
                          {mail.timestamp && (
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <Clock size={16} />
                              <span className="font-medium">
                                {new Date(mail.timestamp).toLocaleString("en-US", {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                  hour: "numeric",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-sm text-red-600">
                            <ShieldOff size={16} />
                            <span className="font-medium">Marked as suspicious content</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNotSpam(mail._id, idx);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors text-sm font-medium"
                          >
                            <ShieldAlert size={16} />
                            Not Spam
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(mail._id, idx);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors text-sm font-medium"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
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

export default Spam;
