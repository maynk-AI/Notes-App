import React from "react";
import { Link } from "react-router-dom";
import { PlusIcon, ShieldCheck } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white backdrop-blur-xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">

          { }
          <Link to="/" className="flex items-center gap-3 group outline-none">
            <div className="relative">
              { }
              <motion.div
                className="absolute -inset-1.5 rounded-xl bg-gradient-to-tr from-purple-300 via-yellow-100 to-slate-200 opacity-40 blur-md transition duration-500 group-hover:opacity-80"
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.8, ease: "anticipate" }}
              />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm border border-slate-100 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-yellow-50/50" />
                <ShieldCheck className="size-6 text-slate-800 relative z-10 transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">
                THINKBOARD
              </h1>
              <span className="text-[10px] font-bold text-purple-600/70 tracking-[0.25em] uppercase mt-1">
                Encrypted
              </span>
            </div>
          </Link>

          { }
          <div className="flex items-center gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                to="/create"
                className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-[0_4px_14px_0_rgb(0,0,0,0.1)] transition-all hover:shadow-[0_6px_20px_rgba(168,85,247,0.2)] hover:bg-slate-800 outline-none"
              >
                { }
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-yellow-500/10" />

                <PlusIcon className="size-4 relative z-10" />
                <span className="relative z-10">New Note</span>
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;