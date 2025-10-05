const TodoItem = require("../models/todoItem"); // ✅ Changed variable name

exports.createTodoItem = async (req, res, next) => {
  // ✅ Fixed function name (singular)
  try {
    console.log(req.body);
    const { task, date } = req.body;
    const todoItem = new TodoItem({ task, date }); // ✅ Different variable name
    await todoItem.save();
    res.status(201).json(todoItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
