const Mood = require("../models/MoodLog");

exports.get_mood = async (req, res) => {
  try {
    const mood = await Mood.find({ user: req.user.id });
    console.log(`mood information:${mood}`);
    res.status(200).json({ mood });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.post_mood = async (req, res) => {
  const { mood } = req.body;
  if (!mood) return res.status(400).json({ error: "Mood is required" });

  try {
    const newMood = await Mood.create({
      mood,
      user:req.user.id,
    });
    res.status(201).json({ message: "Mood added", mood: newMood });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.put_mood = async (req, res) => {
  const { mood, note } = req.body;
  try {
    const moodd = await Mood.findOne({ _id: req.params.id, user: req.user.id });
    if (!moodd) return res.status(404).json({ error: "Mood not found" });
    if (mood !== undefined) {
      console.log("Updating Mode:", mood);
      moodd.mood = mood;
    }
    if (note !== undefined) {
      console.log("Updating note:", note);
      moodd.note = note;
    }
    await moodd.save();
    res.status(200).json({ message: "Mode updated", moodd });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.delete_mood = async (req, res) => {
  try {
    const moodd = await Mood.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!moodd) return res.status(404).json({ error: "Mood not found" });
    res.status(200).json({ message: "Mood deleted", moodd });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
