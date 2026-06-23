const Goal = require("../models/Goals");

exports.get_goals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });

    console.log(`Goals information:`, goals);

    res.status(200).json({ goals });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.post_goal = async (req, res) => {
  const { title, description, month } = req.body;

  if (!title || !month)
    return res.status(400).json({ error: "Title and month are required" });

  try {
    const goal = await Goal.create({
      title,
      description,
      month,
      userId: req.user.id,
    });

    res.status(201).json({ message: "Goal created", goal });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.put_goal = async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!goal) return res.status(404).json({ error: "Goal not found" });

    Object.assign(goal, req.body);

    await goal.save();

    res.status(200).json({ message: "Goal updated fully", goal });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.patch_goal = async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!goal) return res.status(404).json({ error: "Goal not found" });

    const allowedFields = [
      "title",
      "description",
      "progress",
      "subtasks",
      "weeklyReminders",
      "monthlyReview",
      "month",
    ];

    for (let key of allowedFields) {
      if (req.body[key] !== undefined) {
        goal[key] = req.body[key];
      }
    }

    await goal.save();

    res.status(200).json({ message: "Goal patched successfully", goal });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.delete_goal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!goal) return res.status(404).json({ error: "Goal not found" });

    res.status(200).json({ message: "Goal deleted", goal });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
