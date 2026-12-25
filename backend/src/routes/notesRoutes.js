import express from "express";

import {
  createNote,
  deleteNote,
  getAllNotes,
  getNoteById,
  updateNote,
  makePrivate,
  unlockNote,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

router.put("/:id/private", makePrivate);

router.put("/:id/unlock", unlockNote);

export default router;