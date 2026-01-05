// src/api/authService.ts
import api from './axios';
import type { UserLoginRequest } from '../interfaces/Login'; 
import type { UserResponse } from '../interfaces/User';
// Adaugă acest import:
import type { UserRegistrationRequest } from '../interfaces/Register';

export const loginUser = async (credentials: UserLoginRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>('/users/login', credentials);
    return response.data;
};

export const registerUser = async (data: UserRegistrationRequest): Promise<UserResponse> => {
    // Trimite un POST către endpoint-ul de register din UserController.java
    const response = await api.post<UserResponse>('/users/register', data);
    return response.data;
};