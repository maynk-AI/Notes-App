import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import api from "../lib/axios.js";
import toast from "react-hot-toast";

import {
  LoaderIcon,
  ArrowLeftIcon,
  Trash2Icon,
  SaveIcon,
  LockIcon,
  UnlockIcon,
  FileQuestion,
  EyeIcon,
  EyeOffIcon,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {

        if (error.response?.status === 404) {
          toast.error("Note not found");
        } else {
          toast.error("Failed to load note");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    try {
      let deletePassword = "";

      if (note.isPrivate) {
        deletePassword = prompt(
          "Enter 4 digit PIN to delete this encrypted note",
        );
        if (!deletePassword) return;
      }

      await api.delete(`/notes/${id}`, {
        data: {
          password: deletePassword,
        },
      });

      toast.success("Note deleted");
      navigate("/");
    } catch (error) {

      if (error.response?.status === 401) {
        toast.error("Incorrect PIN");
      } else {
        toast.error(error.response?.data?.message || "Failed to delete note");
      }
    }
  };

  const handleSave = async () => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please add a title and content");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  const handleMakePrivate = async () => {

    if (password.trim().length !== 4 || isNaN(password)) {
      toast.error("PIN must be exactly 4 digits");
      return;
    }

    try {
      await api.put(`/notes/${id}/private`, {
        password: password.trim(),
      });

      toast.success("Note encrypted successfully");


      setNote({
        ...note,
        isPrivate: true,
      });

      setPassword("");

      navigate("/");
    } catch (error) {


      if (error.response?.status === 400) {
        toast.error(error.response.data.message || "Invalid PIN");
      } else {
        toast.error("Failed to encrypt note");
      }
    }
  };

  const handleUnlock = async () => {
    try {
      const res = await api.put(`/notes/${id}/unlock`, {
        password: password.trim(),
      });


      setNote(res.data);

      setPassword("");

      toast.success("Note decrypted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Incorrect PIN");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-400">
          <LoaderIcon className="animate-spin size-8 text-[#FBAA19]" />
          <span className="text-sm font-semibold tracking-widest uppercase">
            Decrypting...
          </span>
        </div>
      </div>
    );
  }


  if (!note) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] max-w-sm w-full border border-slate-100"
        >
          <div className="mx-auto w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
            <FileQuestion className="size-8 text-slate-300" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2 tracking-tight">
            Note Missing
          </h1>
          <p className="text-slate-500 text-sm mb-8">
            This note may have been deleted or the URL is incorrect.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center w-full px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-all shadow-sm"
          >
            Return to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden selection:bg-purple-200">
      { }
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-50">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#FBAA19]/15 blur-[120px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px] opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50"></div>
      </div>

      { }
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-8 pb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 font-semibold transition-colors px-2 py-1 rounded-lg hover:bg-slate-200/50"
        >
          <ArrowLeftIcon className="size-4.5" />
          Dashboard
        </Link>

        <button
          onClick={handleDelete}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-red-600 font-semibold transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
        >
          <Trash2Icon className="size-4.5" />
          Delete Note
        </button>
      </div>

      { }
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col bg-white rounded-t-[32px] shadow-[0_-12px_40px_rgba(0,0,0,0.03)] border-t border-x border-white p-8 md:p-12"
      >
        {note.isPrivate && (
          <div className="mb-6 inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-widest border border-purple-100">
            <LockIcon className="size-3" />
            Encrypted
          </div>
        )}

        <input
          type="text"
          placeholder="Document Title"
          className="w-full text-4xl md:text-5xl font-extrabold text-slate-900 placeholder:text-slate-200 focus:outline-none mb-6 tracking-tight bg-transparent"
          value={note.title}
          onChange={(e) => setNote({ ...note, title: e.target.value })}
        />

        { }
        <div className="w-full border-t-2 border-dashed border-slate-200/80 mb-6" />

        <textarea
          placeholder="Start typing your note here..."
          className="w-full flex-1 text-lg leading-relaxed text-slate-700 placeholder:text-slate-300 focus:outline-none resize-none bg-transparent"
          value={note.content}
          onChange={(e) => setNote({ ...note, content: e.target.value })}
        />

        { }
        <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          { }
          <div
            className={`w-full md:w-auto flex-1 p-4 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-4 border transition-colors ${note.isPrivate ? "bg-gradient-to-r from-purple-50 to-white border-purple-100" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="flex-1 w-full flex items-center justify-between gap-4">
              { }
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5 pl-1">
                  {note.isPrivate
                    ? "Security PIN Required"
                    : "Set Security PIN (Optional)"}
                </label>

                <div className="relative inline-block">
                  <input
                    type={showPassword ? "text" : "password"}
                    maxLength={4}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="••••"
                    className="w-28 bg-white border border-slate-200 rounded-xl pl-3 pr-9 py-2 text-center text-xl tracking-[0.3em] text-slate-800 focus:outline-none focus:border-[#FBAA19] focus:ring-[3px] focus:ring-[#FBAA19]/20 transition-all shadow-sm"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value.replace(/[^0-9]/g, ""))
                    }
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="size-4" />
                    ) : (
                      <EyeIcon className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-5 md:pt-0">
                {note.isPrivate ? (
                  <button
                    onClick={handleUnlock}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold shadow-sm transition-all flex items-center gap-2"
                  >
                    <UnlockIcon className="size-4" />
                    Decrypt
                  </button>
                ) : (
                  <button
                    onClick={handleMakePrivate}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold shadow-sm transition-all flex items-center gap-2"
                  >
                    <LockIcon className="size-4 text-slate-300" />
                    Encrypt
                  </button>
                )}
              </div>
            </div>
          </div>

          { }
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            disabled={saving}
            className="w-full md:w-auto px-8 py-3.5 rounded-xl bg-[#FBAA19] hover:bg-[#E19816] text-black text-[14px] font-bold shadow-[0_4px_14px_0_rgba(251,170,25,0.2)] transition-shadow flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            <SaveIcon className="size-4.5" />
            {saving ? "Saving..." : "Save Changes"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default NoteDetailPage;
