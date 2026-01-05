// src/api/axios.ts
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8081/api', // Portul configurat în application.yaml
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;