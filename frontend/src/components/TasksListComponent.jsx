import React, { useEffect, useState } from 'react'
import { TaskService } from '../services/TaskService';
import TaskComponent from './TaskComponent';

function TasksListComponent({ onTaskClicked }) {

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        TaskService.GetAllTasks().then((res) => {
            let responseTasks = res;
            if (filter === 'completed') {
                responseTasks = responseTasks.filter(task => task.completed)
            }else if(filter === ''){
                responseTasks = responseTasks.filter(task => !task.completed)
            }
            setTasks(responseTasks);
        }).catch(err => {
            console.error(err);
        });
    });

    return (<>
        {tasks.length > 0 ?
            (
                <div className="carusel-container">
                    <select value={filter} onChange={(e) => { setFilter(e.target.value) }}>
                        <option value='all'>All</option>
                        <option value='completed'>completed</option>
                        <option value='pending'>pending</option>
                    </select>
                    <div className="carusel-track">
                        <div className="carusel-group">
                            {tasks.map(task => <TaskComponent key={task.id} task={task} onClickHandler={() => {
                                console.log(task);
                                onTaskClicked(task);
                            }} />)}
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
