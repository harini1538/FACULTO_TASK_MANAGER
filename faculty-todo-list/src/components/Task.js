// task.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Task.css';

const Tasks = ({ setTasks }) => {
  const [task, setTask] = useState('');
  const [deadline, setDeadline] = useState('');
  const navigate = useNavigate();

  const handleTaskChange = (e) => setTask(e.target.value);
  const handleDeadlineChange = (e) => setDeadline(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (task && deadline) {
      try {
        await axios.post('http://localhost:5000/tasks', { task, deadline });
        const response = await axios.get('http://localhost:5000/tasks');
        setTasks(response.data);
        navigate('/deadlines');
      } catch (error) {
        console.error('Error adding task:', error);
      }
    }
  };

  return (
    <div className="tasks-container">
      <h2>Manage Tasks</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Task Name</label>
          <input
            type="text"
            value={task}
            onChange={handleTaskChange}
            placeholder="Enter task"
            required
          />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input
            type="datetime-local"
            value={deadline}
            onChange={handleDeadlineChange}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Add Task</button>
      </form>
    </div>
  );
};

export default Tasks;
