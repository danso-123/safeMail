import React, { useEffect, useState } from "react";
import { 
  Mail, ShieldOff, Clock, User, Loader2, MailOpen, 
  Inbox as InboxIcon, Trash2 
} from "lucide-react";
import api from "../services/api";
import toast from "react-hot-toast";

const Inbox = ({ userEmail }) => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState(null);

  useEffect(() => {
    if (!userEmail) return;

    const fetchInbox = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/inbox/${userEmail}`);
        setEmails(res.data || []);
      } catch (error) {
        console.error("Error fetching inbox", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInbox();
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

  const handleMoveToSpam = async (mail, idx) => {
    try {
      await api.post("/mark-as-spam", { 
        email_id: mail._id, 
        owner: userEmail 
      });

      setEmails(prev => prev.filter((_, i) => i !== idx));
      setSelectedEmail(null);
      toast.success("Email moved to spam");
    } catch (error) {
      console.error(error);
      toast.error("Failed to move email to spam");
    }
  };

  const handleMoveToTrash = async (mail, idx) => {
    try {
      await api.post("/move-to-trash", { 
        email_id: mail._id, 
        owner: userEmail 
      });

      setEmails(prev => prev.filter((_, i) => i !== idx));
      setSelectedEmail(null);
      toast.success("Email moved to trash");
    } catch (error) {
      console.error(error);
      toast.error("Failed to move email to trash");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading your inbox...</p>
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
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl">
              <InboxIcon size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Inbox</h2>
              <p className="text-gray-500 text-sm mt-1">
                {emails.length} {emails.length === 1 ? "message" : "messages"}
              </p>
            </div>
          </div>
        </div>

        {emails.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="bg-gradient-to-r from-blue-100 to-indigo-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <MailOpen size={48} className="text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your inbox is empty</h3>
            <p className="text-gray-500">When you receive emails, they'll appear here</p>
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
                  className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border-2 ${selectedEmail === idx ? "border-blue-500" : "border-transparent"}`}
                >
                  <div className="p-5">

                    {/* Preview */}
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{senderInitial}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-800 text-lg truncate">
                              {mail.subject || "(No Subject)"}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <User size={14} className="text-gray-400" />
                              <p className="text-sm text-gray-600 truncate">{sender}</p>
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
                      <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock size={16} />
                          <span className="font-medium">
                            {new Date(mail.timestamp).toLocaleString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit"
                            })}
                          </span>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleMoveToSpam(mail, idx); }}
                            className="flex items-center gap-2 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition-colors text-sm font-medium"
                          >
                            <ShieldOff size={16} />
                            Move to Spam
                          </button>

                          <button
                            onClick={(e) => { e.stopPropagation(); handleMoveToTrash(mail, idx); }}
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

export default Inbox;
