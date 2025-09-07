import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete, darkMode }) => {
  return (
    <div className={`flex items-center justify-between p-5 ${darkMode ? 'bg-gray-700/80' : 'bg-white/80'} backdrop-blur-sm rounded-xl shadow-lg mb-3 ${darkMode ? 'border-gray-600/30' : 'border-white/30'} border animate-slide-in hover:shadow-xl transition-all duration-300 transform hover:scale-102`}>
      <div className="flex items-center flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mr-4 h-6 w-6 text-purple-600 focus:ring-purple-500 border-gray-300 rounded-full transition-all duration-300"
        />
        <span className={`text-lg transition-all duration-300 ${todo.completed ? 'line-through text-gray-400' : darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="ml-4 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300 transform hover:scale-110 transition-all duration-300 font-medium"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;