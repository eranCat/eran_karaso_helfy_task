import axios from "axios";

const BASE_URL = "http://localhost:4000/api/tasks";

export const TaskService = {
    GetAllTasks: async () => {
        try {
            const res = await axios.get(BASE_URL);
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    AddTask: async ({ title, description, priority }) => {
        try {
            const res = await axios.post(BASE_URL, { title, description, priority });
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    UpdateTask: async ({ id, title, description, priority }) => {
        console.log(id, title, description, priority);
        
        try {
            const res = await axios.put(`${BASE_URL}/${id}`, { title, description, priority });
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    DeleteTask: async (id) => {
        try {
            const res = await axios.delete(`${BASE_URL}/${id}`, { id });
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },
    ToggleTask: async (id) => {
        try {           
            const res = await axios.patch(`${BASE_URL}/${id}/toggle`);
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },
    
}
