// Deadlines.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Deadlines.css';

const Deadlines = () => {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks when the component mounts
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get('http://localhost:5000/tasks');
        setTasks(response.data);
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };

    fetchTasks();
  }, []);

  // Toggle task completion and handle deletion if completed
  const handleCompletionToggle = async (taskId) => {
    const numericTaskId = parseInt(taskId, 10); // Ensure ID is a number

    const taskIndex = tasks.findIndex((task) => task.id === numericTaskId);
    if (taskIndex === -1) return;

    const updatedTask = {
      ...tasks[taskIndex],
      isCompleted: !tasks[taskIndex].isCompleted,
    };

    try {
      // Send PUT request to update task completion status
      await axios.put(`http://localhost:5000/tasks/${numericTaskId}`, updatedTask);

      // Update local state to reflect the updated task
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === numericTaskId ? updatedTask : task
        )
      );

      // If the task is completed, delete it from the server and remove it from state
      if (updatedTask.isCompleted) {
        await axios.delete(`http://localhost:5000/tasks/${numericTaskId}`);
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== numericTaskId));
      }
    } catch (error) {
      console.error('Error updating or deleting task:', error);
    }
  };

  return (
    <div className="deadlines-container">
      <h2>Task Deadlines</h2>
      {tasks.length > 0 ? (
        <div className="task-cards">
          {tasks.map((task) => (
            <div className="task-card" key={task.id}> {/* Ensure task.id is unique */}
              <h3>{task.task}</h3>
              <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleString()}</p>
              <p><strong>Status:</strong> {task.isCompleted ? 'Completed' : 'Incomplete'}</p>
              
            </div>
          ))}
        </div>
      ) : (
        <p>No tasks available.</p>
      )}
    </div>
  );
};

export default Deadlines;
