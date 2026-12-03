import React from 'react'

function TaskComponent({task}) {
  return (
    <div>
      {JSON.stringify(task)}
    </div>
  )
}

export default TaskComponent
