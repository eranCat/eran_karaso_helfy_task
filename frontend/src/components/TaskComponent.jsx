import React from 'react'

function TaskComponent({task, onClickHandler}) {
  const createdAt = new Date(task.createdAt);
  const formattedDate = createdAt.toLocaleDateString('he-il');
  return (
    <div className='task_container carusel-item' onClick={onClickHandler}>
      <div>{task.title}</div>
      <div>{task.description}</div>
      <div>priority: {task.priority}</div>
      <div>created: {formattedDate}</div>
    </div>
  )
}

export default TaskComponent
