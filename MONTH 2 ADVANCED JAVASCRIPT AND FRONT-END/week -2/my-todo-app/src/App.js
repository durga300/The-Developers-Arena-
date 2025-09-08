import React, { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [error, setError] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    setError('');
    
    if (inputValue.trim() === '') {
      setError('Please enter a task');
      return;
    }
    
    if (todos.some(todo => todo.text.toLowerCase() === inputValue.toLowerCase())) {
      setError('This task already exists');
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const deleteTodo = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditValue(text);
    setError('');
  };

  const saveEdit = (id) => {
    if (editValue.trim() === '') {
      setError('Task cannot be empty');
      return;
    }
    
    if (todos.some(todo => 
      todo.id !== id && 
      todo.text.toLowerCase() === editValue.toLowerCase()
    )) {
      setError('This task already exists');
      return;
    }

    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: editValue } : todo
    ));
    setEditingId(null);
    setEditValue('');
    setError('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
    setError('');
  };

  return (
    <div className="app">
      <h1>React To-Do List</h1>
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <button type="submit" className="add-button">Add Task</button>
      </form>
      
      {error && <div className="error-message">{error}</div>}
      
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            {editingId === todo.id ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="edit-input"
                  autoFocus
                />
                <button onClick={() => saveEdit(todo.id)} className="save-button">Save</button>
                <button onClick={cancelEdit} className="cancel-button">Cancel</button>
              </div>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  className="checkbox"
                />
                <span className="todo-text">{todo.text}</span>
                <div className="todo-actions">
                  <button onClick={() => startEditing(todo.id, todo.text)} className="edit-button">
                    Edit
                  </button>
                  <button onClick={() => deleteTodo(todo.id)} className="delete-button">
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App; 