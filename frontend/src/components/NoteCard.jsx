import { LockIcon, PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate } from "../lib/utils";
import toast from "react-hot-toast";
import api from "../lib/axios";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();

    if (!window.confirm("Delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
      toast.success("Note deleted successfully");
    } catch {
      toast.error("Failed to delete note");


    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        to={`/note/${note._id}`}

        className="relative block h-full rounded-[28px] overflow-hidden bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_25px_rgba(0,0,0,0.12)] transition-all duration-300 group outline-none flex flex-col border border-black/5"
      >
        { }
        { }
        <div className="bg-[#FFD800] px-5 pt-5 pb-4 flex items-start justify-between gap-4 relative z-10">
          <h3 className="font-bold text-[1.1rem] text-black leading-tight line-clamp-1 tracking-tight">
            {note.isPrivate ? "Encrypted Note" : note.title}
          </h3>

          {note.isPrivate && (
            <div className="flex-shrink-0 text-black/70">
              <LockIcon className="size-[18px]" />
            </div>
          )}
        </div>

        { }
        <div
          className="flex-1 flex flex-col relative px-5 pt-4 pb-5"
          style={{



            backgroundImage: `
              radial-gradient(circle, #CBD5E1 1.5px, transparent 1.5px),
              repeating-linear-gradient(transparent, transparent 27px, #F1F5F9 27px, #F1F5F9 28px)
            `,
            backgroundSize: '12px 10px, 100% 100%',
            backgroundPosition: 'top center, top center',
            backgroundRepeat: 'repeat-x, no-repeat'
          }}
        >
          { }
          <p
            className={`relative z-10 text-[15px] leading-[28px] line-clamp-3 mb-6 flex-grow ${
              note.isPrivate ? 'text-slate-400 italic' : 'text-slate-600'
            }`}
          >
            {note.isPrivate ? "Content is safely hidden behind encryption." : note.content}
          </p>

          { }
          <div className="relative z-10 flex items-center justify-between pt-2 mt-auto">
            { }
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-white px-1">
              {formatDate(new Date(note.createdAt))}
            </span>

            { }
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white rounded-full">
              <div className="p-2 rounded-full text-slate-400 hover:text-black hover:bg-slate-100 transition-colors">
                <PenSquareIcon className="size-[18px]" />
              </div>

              <button
                className="p-2 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors focus:outline-none"
                onClick={(e) => handleDelete(e, note._id)}
                aria-label="Delete note"
              >
                <Trash2Icon className="size-[18px]" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default NoteCard;
