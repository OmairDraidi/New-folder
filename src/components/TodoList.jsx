import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, darkMode }) => {
  if (todos.length === 0) {
    return (
      <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        <div className="text-6xl mb-4">📝</div>
        <p className="text-lg">No todos found</p>
        <p className="text-sm mt-2">Add a new todo to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          className="animate-bounce-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            darkMode={darkMode}
          />
        </div>
      ))}
    </div>
  );
};

export default TodoList;