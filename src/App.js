import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {
    if (task.trim() === '') return;

    if (editIndex !== null) {
      // Update existing todo
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // Add new todo
      setTodos([...todos, task]);
    }

    setTask('');
  };

  const deleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);

    // Reset edit mode if deleted item was being edited
    if (editIndex === index) {
      setEditIndex(null);
      setTask('');
    }
  };

  const editTodo = (index) => {
    setTask(todos[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1>TODO LIST</h1>

      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTodo}>
        {editIndex !== null ? 'Update' : 'Submit'}
      </button>

      <h3>My List</h3>

      {todos.map((value, index) => ( 
        <div key={index}>
          <span>
            {index + 1}. {value}
          </span>

          <button onClick={() => editTodo(index)}>Edit</button>

          <button onClick={() => deleteTodo(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}