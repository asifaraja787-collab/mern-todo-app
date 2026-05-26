import Task from "../models/Task.js";

// GET TASKS
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(tasks);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      user: req.user._id,
    });

    res.status(201).json(task);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const { title, completed } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    if (title !== undefined) {
      task.title = title;
    }

    if (completed !== undefined) {
      task.completed = completed;
    }

    const updatedTask = await task.save();

    res.json(updatedTask);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    res.json({
      message: "Task deleted",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};