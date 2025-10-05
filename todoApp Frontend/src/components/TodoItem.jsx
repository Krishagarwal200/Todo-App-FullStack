function TodoItem({ id, todoName, todoDate, completed, onDeleteClick, onToggleComplete }) {
  return (
    <div className={`w-full max-w-4xl mx-auto mb-4 group transition-all duration-200 ${completed ? 'opacity-75' : ''}`}>
      <div className={`flex items-center justify-between p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border-l-4 ${completed
        ? 'bg-green-50 border-green-500 hover:border-green-600'
        : 'bg-white border-blue-500 hover:border-purple-500'
        }`}>
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => onToggleComplete(id)}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-500 hover:bg-green-50'
              }`}
          >
            {completed && '✓'}
          </button>
          <div className="flex-1">
            <h3 className={`text-lg font-semibold ${completed ? 'text-gray-500 line-through' : 'text-gray-800'
              }`}>
              {todoName}
            </h3>
            {todoDate && (
              <p className={`text-sm mt-1 ${completed ? 'text-gray-400' : 'text-gray-500'
                }`}>
                Due: {new Date(todoDate).toLocaleDateString()}
                {!completed && new Date(todoDate) < new Date() && (
                  <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
                    Overdue
                  </span>
                )}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onToggleComplete(id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${completed
              ? 'bg-gray-500 hover:bg-gray-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
          >
            {completed ? 'Undo' : 'Complete'}
          </button>
          <button
            type="button"
            onClick={() => onDeleteClick(id)}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;