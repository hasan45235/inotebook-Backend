const express = require("express");
const router = express.Router();
const Notes = require("../modals/notes");
const fetchuser = require("../middleware/fetchuser");
const { body, validationResult } = require("express-validator");

// Route 1 : getting all notes using GET method

router.get("/fetchallnotes", fetchuser, async (req, res) => {
  try {
    const notes = await Notes.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
});

// Route 2 : Adding a note using POST method

router.post(
  "/addnote",
  fetchuser,
  [
    body("title", "Enter a valid title").isLength({ min: 3 }),
    body("description", "Description must be at least 5 characters").isLength({ min: 5 }),
  ],
  async (req, res) => {
    const { title, description , tag } = req.body;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      
      const newNote = new Notes({
        title,
        description,
        tag,
        user: req.user.id,
      });

      const savedNote = await newNote.save();
      res.json(savedNote);


    } catch (error) {
      console.error(error.message);
      res.status(500).send("Server error");
    }
  }
);

// Route 3 : Updating a note using PUT method

router.put("/updatenote/:id", fetchuser, async (req, res) => {
  
  const { title, description, tag } = req.body;
  const newNote = {};
  if (title) { newNote.title = title; }
  if (description) { newNote.description = description; }
  if (tag) { newNote.tag = tag; }

  try {
    let note = await Notes.findById(req.params.id);
    if (!note) { return res.status(404).send("Not Found"); }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }

    note = await Notes.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true });
    res.json(note);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
});

// Route 4 : Deleting a note using DELETE method

router.delete("/deletenote/:id", fetchuser, async (req, res) => {
  try {
    let note = await Notes.findById(req.params.id);
    if (!note) { return res.status(404).send("Not Found"); }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }

    note = await Notes.findByIdAndDelete(req.params.id);
    res.json({ "Success": "Note has been deleted", note: note });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
});

module.exports = router;
