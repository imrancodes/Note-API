import express from "express";
import { Authorization } from "../middleware/auth.js";
import { handleCreateNote, handleDeleteNote, handleShowNotes, handleUpdateNote } from "../controller/note.js";

const noteRoute = express.Router();

noteRoute.post('/', Authorization, handleCreateNote);
noteRoute.get('/', Authorization, handleShowNotes);
noteRoute.patch('/:id', Authorization, handleUpdateNote);
noteRoute.delete('/:id', Authorization, handleDeleteNote);

export default noteRoute;