import React from 'react'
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
  return (
    <div className='task_container carusel-item' onClick={onClickHandler}>
      <div>{task.title}</div>
      <div>{task.description}</div>
      <div>priority: {task.priority}</div>
      <div>created: {formattedDate}</div>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default TaskComponent
