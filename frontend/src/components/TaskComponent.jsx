import React from 'react'

function TaskComponent({task}) {
  const createdAt = new Date(task.createdAt);
  const formattedDate = createdAt.toLocaleDateString('he-il');
  return (
    <div className='task_container carusel-item'>
      <div>{task.title}</div>
      <div>priority: {task.priority}</div>
      <div>created: {formattedDate}</div>
    </div>
  )
}

export default TaskComponent
