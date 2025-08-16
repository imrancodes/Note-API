import NOTE from "../model/note.js";

export const handleCreateNote = async (req, res) => {
  const { title, content } = req.body;

  const result = await NOTE.create({
    title,
    content,
    userId: req.user.id,
  });

  return res
    .status(201)
    .json({ msg: "Note created successfully", note: result });
};

export const handleShowNotes = async (req, res) => {
  const result = await NOTE.find({ userId: req.user.id });
  return res.json(result);
};

export const handleUpdateNote = async (req, res) => {
  const note = await NOTE.findOne({ _id: req.params.id, userId: req.user.id });
  if (!note) return res.status(404).json({ msg: "Note not found" });

  note.title = req.body.title || note.title;
  note.content = req.body.content || note.content;
  await note.save();

  return res.json({ msg: "Note updated successfully", note });
};

export const handleDeleteNote = async (req, res) => {
  const note = await NOTE.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!note) return res.status(404).json({ msg: "Note not found" });
  return res.json({ msg: "Note deleted successfully" });
};
