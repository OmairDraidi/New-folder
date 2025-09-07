import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';

// Custom SVG Icons
const SunIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  // Load todos and theme from localStorage on mount
  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
    const storedTheme = localStorage.getItem('darkMode');
    if (storedTheme) {
      setDarkMode(JSON.parse(storedTheme));
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.target.tagName === 'INPUT') return; // Don't interfere with input fields

      switch (e.key.toLowerCase()) {
        case 'd':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            toggleDarkMode();
          }
          break;
        case 'a':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            document.querySelector('input[type="text"]').focus();
          }
          break;
        case 'escape':
          setSearchTerm('');
          setFilter('all');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Auto-switch theme every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDarkMode(prev => !prev);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Save todos and theme to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTodo = () => {
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input.trim(),
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInput('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Filter and search todos
  const filteredTodos = todos.filter(todo => {
    const matchesFilter = filter === 'all' ||
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed);
    const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900' : 'bg-gradient-to-br from-purple-400 via-pink-500 to-red-500'} flex items-center justify-center p-4 animate-fade-in transition-all duration-500`}>
      <div className={`w-full max-w-lg ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-sm rounded-2xl shadow-2xl p-8 border ${darkMode ? 'border-gray-700/50' : 'border-white/20'} transition-all duration-500`}>
        {/* Header with Dark Mode Toggle */}
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-3xl font-bold bg-gradient-to-r ${darkMode ? 'from-purple-400 to-pink-400' : 'from-purple-600 to-pink-600'} bg-clip-text text-transparent`}>
            TodoApp
          </h1>
          <button
            onClick={toggleDarkMode}
            className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-300 transform hover:scale-110`}
          >
            {darkMode ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        {/* Statistics */}
        <div className="flex justify-between mb-6 text-sm">
          <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Total: {todos.length}
          </span>
          <span className={`${darkMode ? 'text-green-400' : 'text-green-600'}`}>
            Active: {activeCount}
          </span>
          <span className={`${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
            Completed: {completedCount}
          </span>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search todos..."
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-purple-300'
                : 'bg-white border-gray-200 text-gray-700 placeholder-gray-400 focus:border-purple-500 focus:ring-purple-200'
            }`}
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          {['all', 'active', 'completed'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                filter === filterType
                  ? darkMode
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-500 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>

        {/* Add Todo Input */}
        <div className="flex mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo"
            className={`flex-1 px-4 py-3 border-2 rounded-l-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-purple-300'
                : 'bg-white border-gray-200 text-gray-700 placeholder-gray-400 focus:border-purple-500 focus:ring-purple-200'
            }`}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-r-xl hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-300 transform hover:scale-105 transition-all duration-300 font-medium flex items-center gap-2"
          >
            <PlusIcon />
            Add
          </button>
        </div>

        {/* Todo List */}
        <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} darkMode={darkMode} />

        {/* Keyboard Shortcuts Help */}
        <div className={`mt-8 p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50/50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
          <h3 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Keyboard Shortcuts
          </h3>
          <div className={`text-xs space-y-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <div><kbd className={`px-1 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>Ctrl+D</kbd> Toggle dark mode</div>
            <div><kbd className={`px-1 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>Ctrl+A</kbd> Focus add todo input</div>
            <div><kbd className={`px-1 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>Esc</kbd> Clear search & reset filter</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;