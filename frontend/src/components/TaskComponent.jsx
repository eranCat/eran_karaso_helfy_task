import React, { useState } from 'react'
import { TaskService } from '../services/TaskService';

function TaskComponent({ task, onClickHandler }) {
  const createdAt = new Date(task.createdAt);
  const formattedDate = createdAt.toLocaleDateString('he-il');

  const handleDelete = () => {
    const shouldDelete = confirm(`Delete ${task.title} ?`);
    if (shouldDelete) {
      TaskService.DeleteTask(task.id)
        .then(_ => alert("Deleted!"))
        .catch(error => {
          alert("not deleted");
          console.error(error);
        });
    }
  };

  const [isCompleted, setIsCompleted] = useState(task.completed);
  const handleCheckChange = (e) => {
    const current = isCompleted;
    setIsCompleted(e.target.checked);
    TaskService.ToggleTask(task.id).catch(error => {
      console.error(error);
      setIsCompleted(current);
    })
  };

  const priorityColors = { 
    'low':'green','medium':'yellow','high':'red'
  }
  return (
    <div className='task_container carusel-item' onClick={onClickHandler}>
      <div>{task.title}</div>
      <div>{task.description}</div>
      <div style={{backgroundColor:priorityColors[task.priority]}}>priority: {task.priority}</div>
      <div>created: {formattedDate}</div>
      <button onClick={handleDelete}>Delete</button>
      <label>
        mark as completed
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={handleCheckChange}
        />
      </label>
    </div>
  )
}

export default TaskComponent
