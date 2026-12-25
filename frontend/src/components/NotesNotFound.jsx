import { NotebookIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const NotesNotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center py-20 space-y-6 max-w-md mx-auto text-center relative z-10"
    >
      { }
      <div className="relative group mb-2">
        { }
        <div className="absolute -inset-4 bg-gradient-to-tr from-purple-300 to-[#FBAA19] opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition-opacity duration-500"></div>

        { }
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-yellow-50/50"></div>
          <NotebookIcon className="size-10 text-slate-400 relative z-10 stroke-[1.5]" />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          No notes yet
        </h3>
        <p className="text-[15px] text-slate-500 leading-relaxed px-4">
          Ready to organize your thoughts? Create your first note to get started on your journey.
        </p>
      </div>

      { }
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="pt-4"
      >
        <Link
          to="/create"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#FBAA19] hover:bg-[#E19816] text-black text-[15px] font-bold shadow-[0_4px_14px_0_rgba(251,170,25,0.2)] hover:shadow-[0_6px_20px_rgba(251,170,25,0.3)] transition-all outline-none"
        >
          <PlusIcon className="size-5" />
          Create Your First Note
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default NotesNotFound;