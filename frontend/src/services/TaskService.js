import axios from "axios";

const BASE_URL = "http://localhost:4000/api/tasks";

export const TaskService = {
    GetAllTasks: async () => {
        try {
            const res = await axios.get(BASE_URL);
            return res.data;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

}
