// src/interfaces/User.ts

// Înlocuim enum cu un Union Type
export type UserType = 'WORKER' | 'EMPLOYER' | 'ADMIN';

export interface UserResponse {
    id: number;
    email: string;
    userType: UserType; // Va accepta doar valorile de mai sus
    createdAt: string; 
}