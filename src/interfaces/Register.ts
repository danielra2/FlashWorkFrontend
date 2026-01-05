import type { UserType } from './User';

export interface UserRegistrationRequest {
    email: string;
    password: string;
    userType: UserType; // Folosim tipul definit deja în User.ts
}