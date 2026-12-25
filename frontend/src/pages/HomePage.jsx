import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import RateLimitedUI from '../components/RateLimitedUI';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import NotesNotFound from '../components/NotesNotFound';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { LoaderIcon } from 'lucide-react';

export const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 flex flex-col selection:bg-purple-200">

      {


}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-50">
        { }
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#FBAA19]/15 blur-[120px]"></div>

        { }
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px] opacity-60"></div>

        { }
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50"></div>
      </div>

      { }
      <div className="relative z-20">
        <Navbar />
      </div>

      { }
      <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 py-10">

        {isRateLimited && <RateLimitedUI />}

        { }
        {!isRateLimited && loading && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-[50vh] gap-4 text-slate-400"
          >
            <LoaderIcon className="animate-spin size-8 text-[#FBAA19]" />
            <span className="text-sm font-semibold tracking-widest uppercase">Loading Notes...</span>
          </motion.div>
        )}

        { }
        {!isRateLimited && !loading && notes.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <NotesNotFound />
          </motion.div>
        )}

        { }
        {!isRateLimited && !loading && notes.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default HomePage;