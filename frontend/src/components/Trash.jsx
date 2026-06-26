import React, { useEffect, useState } from "react";
import { Trash2, Clock, User, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import api from "../services/api";
import useUserStore from "../store/useUserStore";
import { toast } from "react-hot-toast";

const Trash = () => {
  const user = useUserStore((state) => state.user);
  const userEmail = user?.email;

  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState(null);

  // Recover email back to its original folder
  const handleRecover = async (emailId, idx, originalFolder) => {
    try {
      await api.post("/recover-email", {
        email_id: emailId,
        owner: userEmail,
        folder: originalFolder, // "inbox", "spam", or "sent"
      });
      // Remove from trash locally
      setEmails(emails.filter((_, i) => i !== idx));
      toast.success("Email recovered successfully");
    } catch (err) {
      console.error("Error recovering email:", err);
      toast.error("Failed to recover email");
    }
  };

  // Permanently delete email
  const handlePermanentDelete = async (emailId, idx) => {
    try {
      await api.post("/delete-permanent", {
        email_id: emailId,
        owner: userEmail,
      });
      setEmails(emails.filter((_, i) => i !== idx));
      toast.success("Email permanently deleted");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete email");
    }
  };

  // Fetch trash emails
  useEffect(() => {
    if (!userEmail) return;

    const fetchTrash = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/trash/${userEmail}`);
        setEmails(res.data);
      } catch (error) {
        console.error("Error fetching trash emails:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrash();
  }, [userEmail]);

  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-gray-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading Trash folder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gray-500 p-3 rounded-xl">
              <Trash2 size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Trash Folder</h2>
              <p className="text-gray-500 text-sm mt-1">
                {emails.length} {emails.length === 1 ? "email" : "emails"} in trash
              </p>
            </div>
          </div>
        </div>

        {/* Empty Trash */}
        {emails.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={48} className="text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Trash is empty</h3>
            <p className="text-gray-500">No emails have been deleted yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {emails.map((mail, idx) => {
              const sender = mail.other || "Unknown";
              const senderInitial = sender.charAt(0).toUpperCase();

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedEmail(selectedEmail === idx ? null : idx)}
                  className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border-2 ${
                    selectedEmail === idx ? "border-gray-500" : "border-gray-200"
                  } relative overflow-hidden`}
                >
                  <div className="p-5 pl-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-gray-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{senderInitial}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-gray-800 text-lg truncate">
                                {mail.subject || "(No Subject)"}
                              </h3>
                              <span className="bg-gray-200 text-gray-700 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                                DELETED
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User size={14} className="text-gray-400" />
                              <p className="text-sm text-gray-600 truncate">{sender}</p>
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
                    <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRecover(mail._id, idx, mail.originalFolder);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors text-sm font-medium"
                      >
                        Recover
                      </button>

                      {/* Delete Permanently Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePermanentDelete(mail._id, idx);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Trash2 size={16} />
                        Delete Permanently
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

export default Trash;
