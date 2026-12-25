import Note from "../models/Note.js";
import mongoose from "mongoose";
import { encrypt, decrypt, hashPin, verifyPin } from "../lib/encryption.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({
      createdAt: -1,
    });

    res.status(200).json(notes);
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getNoteById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json(note);
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const createNote = async (req, res) => {
  try {
    const {
      title,
      content,
      isPrivate,
      password,
    } = req.body;

    if (typeof title !== "string" || !title.trim() || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({ message: "Title and content are required" });
    }
    if (title.length > 500 || content.length > 100000) {
      return res.status(413).json({ message: "Note is too large" });
    }

    const pin = typeof password === "string" ? password.trim() : "";
    let finalTitle = title;
    let finalContent = content;


    if (isPrivate === true) {
      if (
        typeof password !== "string" ||
        !/^\d{4}$/.test(pin)
      ) {
        return res.status(400).json({
          message: "PIN must be 4 digits",
        });
      }

      finalTitle = encrypt(title, pin);

      finalContent = encrypt(content, pin);
    }

    const newNote = new Note({
      title: finalTitle,
      content: finalContent,
      isPrivate: isPrivate === true,
      notePassword: isPrivate === true ? hashPin(pin) : null,
    });

    const savedNote = await newNote.save();

    res.status(201).json(savedNote);
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }
    if (typeof title !== "string" || !title.trim() || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({ message: "Title and content are required" });
    }
    if (title.length > 500 || content.length > 100000) {
      return res.status(413).json({ message: "Note is too large" });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      {
        new: true,
      },
    );

    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json(updatedNote);
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const deleteNote = async (req, res) => {
  try {
    const { password } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }


    if (note.isPrivate) {
      if (typeof password !== "string" || !/^\d{4}$/.test(password.trim())) {
        return res.status(400).json({
          message: "A 4 digit PIN is required",
        });
      }

      if (!verifyPin(password.trim(), note.notePassword)) {
        return res.status(401).json({
          message: "Wrong password",
        });
      }
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const makePrivate = async (req, res) => {
  try {
    const { password } = req.body;
    const pin = typeof password === "string" ? password.trim() : "";

    if (!/^\d{4}$/.test(pin)) {
      return res.status(400).json({
        message: "Password must be 4 digits",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (note.isPrivate) {
      return res.status(400).json({
        message: "Note already private",
      });
    }

    note.title = encrypt(note.title, pin);
    note.content = encrypt(note.content, pin);

    note.isPrivate = true;
    note.notePassword = hashPin(pin);

    await note.save();

    res.status(200).json({
      message: "Note encrypted successfully",
    });
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const unlockNote = async (req, res) => {
  try {
    const { password } = req.body;

    if (typeof password !== "string" || !/^\d{4}$/.test(password.trim())) {
      return res.status(400).json({ message: "PIN must be 4 digits" });
    }
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (!verifyPin(password.trim(), note.notePassword)) {
      return res.status(401).json({
        message: "Wrong password",
      });
    }


    note.title = decrypt(note.title, password.trim());

    note.content = decrypt(
      note.content,
      password.trim()
    );


    note.isPrivate = false;

    note.notePassword = null;

    await note.save();

    res.status(200).json(note);
  } catch (error) {


    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
