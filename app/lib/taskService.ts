import axios from 'axios';

const API_URL = 'https://full-stack-backend-livid.vercel.app';

export const fetchTasks = async () => {
    try{
        const response = await axios.get(API_URL);
        return response.data;
    }catch(error){
        console.error('Error fetchng tasks: ', error);
        return [];
    }
};