import { useState } from 'react'
import '../styles/App.css'
import TaskForm from './TaskForm.jsx'
import TasksListComponent from './TasksListComponent.jsx'

function App() {
  const [task,setTask] = useState(null);
  return (<>
    <TaskForm task={task}/>
    <TasksListComponent onTaskClicked={setTask}/>
  </>
  )
}

export default App
