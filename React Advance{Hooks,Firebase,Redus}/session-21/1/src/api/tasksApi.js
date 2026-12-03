import axios from 'axios';

const API_URL = 'http://localhost:3001/tasks';

export const fetchTasks = () => axios.get(API_URL);
export const createTask = (task) => axios.post(API_URL, task);
export const updateTask = (id, changes) => axios.patch(`${API_URL}/${id}`, changes);
export const removeTask = (id) => axios.delete(`${API_URL}/${id}`);
