import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../lib/axios.js";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldCheck,
} from "lucide-react";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }


    if (
      isPrivate &&
      !/^\d{4}$/.test(password.trim())
    ) {
      toast.error("PIN must be exactly 4 digits");
      return;
    }

    setLoading(true);

    try {
      await api.post("/notes", {
        title,
        content,
        isPrivate,
        password,
      });

      toast.success(
        isPrivate
          ? "Encrypted note created successfully"
          : "Note created successfully"
      );

      navigate("/");
    } catch (error) {


      if (error.response?.status === 429) {
        toast.error(
          "Slow Down! You're creating notes too fast",
          {
            duration: 4000,
            icon: "💀",
          }
        );
      } else {
        toast.error(error.response?.data?.message || "Failed to create note");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-100 flex items-center justify-center p-4 overflow-hidden">

      { }
      <svg className="absolute inset-0 z-0 h-full w-full pointer-events-none opacity-[0.04]">
        <pattern
          id="doodle-pattern"
          x="0"
          y="0"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          { }
          <g transform="translate(20, 20) rotate(-5)">
            <rect
              x="0"
              y="0"
              width="24"
              height="32"
              rx="2"
              fill="none"
              stroke="#000"
              strokeWidth="2"
            />
          </g>

          { }
          <g transform="translate(80, 70) rotate(10)">
            <rect
              x="4"
              y="10"
              width="16"
              height="12"
              rx="2"
              fill="none"
              stroke="#000"
              strokeWidth="2"
            />
          </g>
        </pattern>

        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="url(#doodle-pattern)"
        />
      </svg>

      { }
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 10,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.3,
        }}
        className="relative z-10 bg-white/90 backdrop-blur-xl rounded-[20px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] w-full max-w-[460px] overflow-hidden border border-white/60"
      >
        <form
          onSubmit={handleSubmit}
          className="p-6"
        >
          { }
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[16px] font-bold text-slate-800 tracking-tight">
              Create Note
            </h2>

            {isPrivate && (
              <div className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-purple-100">
                <ShieldCheck className="size-3.5" />
                Encrypted
              </div>
            )}
          </div>

          { }
          <div className="mb-4">
            <label className="text-[13px] text-slate-600 font-medium block mb-2">
              Title
            </label>

            <input
              type="text"
              placeholder={
                isPrivate
                  ? "Encrypted title..."
                  : "Note title"
              }
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full bg-white border border-slate-200 hover:border-slate-300 rounded-[10px] px-4 py-2.5 text-[14px] text-slate-800 focus:outline-none focus:border-[#FBAA19] focus:ring-[3px] focus:ring-[#FBAA19]/20 transition-all shadow-sm"
            />
          </div>

          { }
          <div className="mb-5">
            <label className="text-[13px] text-slate-600 font-medium block mb-2">
              Content
            </label>

            <textarea
              placeholder={
                isPrivate
                  ? "This content will be encrypted..."
                  : "Write your note..."
              }
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              className="w-full bg-white border border-slate-200 hover:border-slate-300 rounded-[10px] px-4 py-3 text-[14px] text-slate-800 h-32 resize-none focus:outline-none focus:border-[#FBAA19] focus:ring-[3px] focus:ring-[#FBAA19]/20 transition-all shadow-sm leading-relaxed"
            />
          </div>

          { }
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <LockIcon className="size-4 text-slate-700" />

                  <h3 className="font-semibold text-slate-800 text-[14px]">
                    Encrypt Note
                  </h3>
                </div>

                <p className="text-[12px] text-slate-500 mt-1">
                  Protect this note using a
                  secure 4 digit PIN.
                </p>
              </div>

              <input
                type="checkbox"
                className="toggle toggle-warning"
                checked={isPrivate}
                onChange={(e) =>
                  setIsPrivate(e.target.checked)
                }
              />
            </div>

            { }
            {isPrivate && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mt-4"
              >
                <label className="text-[12px] font-semibold text-slate-600 block mb-2">
                  4 Digit Security PIN
                </label>

                <div className="relative">
                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    maxLength={4}
                    placeholder="••••"
                    value={password}
                    onChange={(e) =>
                      setPassword(
                        e.target.value.replace(
                          /[^0-9]/g,
                          ""
                        )
                      )
                    }
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 pr-11 text-center text-lg tracking-[0.35em] focus:outline-none focus:border-[#FBAA19] focus:ring-[3px] focus:ring-[#FBAA19]/20 shadow-sm"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="size-4" />
                    ) : (
                      <EyeIcon className="size-4" />
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          { }
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[13px] font-medium text-slate-700 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 rounded-xl bg-[#FBAA19] hover:bg-[#E59912] text-[13px] font-bold text-black transition-all shadow-sm hover:shadow disabled:opacity-50"
            >
              {loading
                ? "Creating..."
                : isPrivate
                ? "Create Encrypted Note"
                : "Create Note"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CreatePage;
