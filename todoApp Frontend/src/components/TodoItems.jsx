import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems, onDeleteClick, onToggleComplete }) => {
  const activeItems = todoItems.filter(item => !item.completed);
  const completedItems = todoItems.filter(item => item.completed);

  return (
    <div className="w-full">
      {/* Active Items Section */}
      {activeItems.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></span>
            Active Tasks ({activeItems.length})
          </h2>
          {activeItems.map((item) => (
            <TodoItem
              key={item.id}
              id={item.id}
              todoDate={item.dueDate}
              todoName={item.name}
              completed={item.completed}
              onDeleteClick={onDeleteClick}
              onToggleComplete={onToggleComplete}
            />
          ))}
        </div>
      )}

      {/* Completed Items Section */}
      {completedItems.length > 0 && (
        <div className="border-t pt-8">
          <h2 className="text-2xl font-bold text-gray-600 mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            Completed ({completedItems.length})
          </h2>
          {completedItems.map((item) => (
            <TodoItem
              key={item.id}
              id={item.id}
              todoDate={item.dueDate}
              todoName={item.name}
              completed={item.completed}
              onDeleteClick={onDeleteClick}
              onToggleComplete={onToggleComplete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoItems;