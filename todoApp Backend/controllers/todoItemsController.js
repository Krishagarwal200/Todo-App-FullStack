const TodoItem = require("../models/todoItem");

exports.createTodoItem = async (req, res, next) => {
  try {
    console.log(req.body);
    const { task, date } = req.body;
    const todoItem = new TodoItem({ task, date });
    await todoItem.save();
    res.status(201).json(todoItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllTodoItems = async (req, res, next) => {
  try {
    const todoItems = await TodoItem.find();
    res.status(200).json(todoItems);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteTodoItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    await TodoItem.findByIdAndDelete(id);
    res.status(204).json(); // Fixed: 204 should not have a body
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.markCompleted = async (req, res, next) => {
  // ✅ Fixed function name
  try {
    const { id } = req.params;
    const todoItem = await TodoItem.findById(id);

    if (!todoItem) {
      return res.status(404).json({ message: "Todo item not found" });
    }

    todoItem.completed = true;
    await todoItem.save();
    res.json(todoItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
