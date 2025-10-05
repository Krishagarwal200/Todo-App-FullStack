import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import "./App.css";
import { useState } from "react";
import { addItemToServer, deleteItemFromServer, getAllItemsFromServer, markItemCompletedOnServer } from "./service/itemService";
import { useEffect } from "react";

function App() {
  const [todoItems, setTodoItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllItemsFromServer().then(initialItems => {
      setTodoItems(initialItems);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  const handleNewItem = async (itemName, itemDueDate) => {
    const item = await addItemToServer(itemName, itemDueDate);
    const newTodoItems = [...todoItems, item];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItem = async (id) => {
    await deleteItemFromServer(id);
    const newTodoItems = todoItems.filter((item) => item.id !== id);
    setTodoItems(newTodoItems);
  };

  const handleToggleComplete = async (id) => {
    const item = todoItems.find(item => item.id === id);
    if (item) {
      const updatedItem = await markItemCompletedOnServer(id, !item.completed);
      const newTodoItems = todoItems.map(item =>
        item.id === id ? updatedItem : item
      );
      setTodoItems(newTodoItems);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your todos...</p>
        </div>
      </div>
    );
  }

  const totalItems = todoItems.length;
  const completedItems = todoItems.filter(item => item.completed).length;
  const activeItems = totalItems - completedItems;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <AppName />

        {/* Stats Summary */}
        {totalItems > 0 && (
          <div className="max-w-4xl mx-auto mb-6 bg-white rounded-lg shadow-sm p-4">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>Total: <strong>{totalItems}</strong></span>
              <span>Active: <strong className="text-blue-600">{activeItems}</strong></span>
              <span>Completed: <strong className="text-green-600">{completedItems}</strong></span>
              <span>Progress: <strong>{Math.round((completedItems / totalItems) * 100)}%</strong></span>
            </div>
            {totalItems > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(completedItems / totalItems) * 100}%` }}
                ></div>
              </div>
            )}
          </div>
        )}

        <AddTodo onNewItem={handleNewItem} />

        {todoItems.length === 0 ? (
          <WelcomeMessage />
        ) : (
          <TodoItems
            todoItems={todoItems}
            onDeleteClick={handleDeleteItem}
            onToggleComplete={handleToggleComplete}
          />
        )}
      </div>
    </div>
  );
}

export default App;