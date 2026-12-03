import React, { useState } from 'react'
import { TaskService } from '../services/TaskService';

function TaskForm() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title && description && priority) {
            //send
            TaskService.AddTask({ title, description, priority }).then(task => {
                
                //clear
                setTitle(''); 
                setDescription('');
            }).catch(err => alert(err));

        }
    };

    return (
        <form className='task_form' onSubmit={handleSubmit}>
            <label htmlFor='title'>Task Title</label>
            <input
                type='text'
                id='title'
                name='title'
                placeholder='Title of your task...'
                value={title || ''}
                onChange={e => setTitle(e.target.value)}
            />

            <label htmlFor='description'>Description</label>
            <textarea
                type='text'
                id='description'
                name='description'
                placeholder='Description of your task...'
                value={description || ''}
                onChange={e => setDescription(e.target.value)}
            />

            <label>
                Priority:{' '}
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </label>

            <input
                id='button-submit-form'
                type="submit"
                value="Submit" />
        </form>
    )
}

export default TaskForm
