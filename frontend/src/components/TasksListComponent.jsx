import React, { useEffect, useState } from 'react'
import { TaskService } from '../services/TaskService';
import TaskComponent from './TaskComponent';

function TasksListComponent({onTaskClicked}) {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        TaskService.GetAllTasks().then((res) => {
            const responseTasks = res;
            setTasks(responseTasks);
        }).catch(err => {
            console.error(err);
        });
    });

    return (<>
        {tasks.length > 0 ?
            (<div className="carusel-container">
                <div className="carusel-track">
                    <div className="carusel-group">
                        {tasks.map(task => <TaskComponent key={task.id} task={task} onClickHandler={()=>{
                            console.log(task);
                            onTaskClicked(task);
                        }}/>)}
                    </div>
                    <div className="carusel-group" aria-hidden="true">
                        {tasks.map(task => <TaskComponent key={`duplicate-${task.id}`} task={task} />)}
                    </div>
                </div>
            </div>) :
            (<div>Create new tasks</div>)
        }
    </>)
}

export default TasksListComponent
