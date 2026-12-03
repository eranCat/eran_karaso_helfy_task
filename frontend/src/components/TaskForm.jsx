import React, { useEffect, useState } from 'react'
import { TaskService } from '../services/TaskService';

function TaskForm({ task = null }) {
    const [id, setId] = useState(task?.id || null);
    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');
    const [priority, setPriority] = useState(task?.priority || 'medium');

    useEffect(() => {
        setId(task?.id ?? null);
        setTitle(task?.title ?? '');
        setDescription(task?.description ?? '');
        setPriority(task?.priority ?? 'medium');
    }, [task]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title && description && priority) {
            if (id) {
                TaskService.UpdateTask({ id, title, description, priority }).then((v) => {
                    alert("updated")
                }).catch(err => alert(err));
            } else {
                TaskService.AddTask({ title, description, priority }).then(task => {
                    //clear
                    setTitle('');
                    setDescription('');
                }).catch(err => alert(err));
            }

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
