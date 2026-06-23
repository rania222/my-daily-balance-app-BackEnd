const Task = require("../models/Task");

exports.get_task=async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    console.log(`task information:${tasks}`)
    res.status(200).json({ tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

exports.post_task= async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  try {
    const newTask = await Task.create({
      title,
      user: req.user.id,
    });
    res.status(201).json({ message: 'Task added', task: newTask });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

exports.put_task= async (req, res) => {
  const { status, title } = req.body;

  try {

    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ error: 'Task not found' });

 
    if (title !== undefined) {
      console.log("Updating task title:", title); 
      task.title = title;
    }

    
    if (status !== undefined) {
      console.log("Updating task status:", status); 
      task.status = status;
    }


    await task.save();

 
    res.status(200).json({ message: 'Task updated', task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
exports.delete_task=async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    res.status(200).json({ message: 'Task deleted', task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}