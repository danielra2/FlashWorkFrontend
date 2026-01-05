// src/pages/auth/LoginPage.tsx
import { useState } from 'react';
import { loginUser } from '../../api/authService';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Aceasta este legătura directă cu metoda login din backend
            const user = await loginUser({ email, password });
            
            // Logica de redirecționare bazată pe UserType din Java
            if (user.userType === 'WORKER') {
                navigate('/worker-dashboard');
            } else {
                navigate('/employer-dashboard');
            }
        } catch (error) {
            alert("Eroare la autentificare!");
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input type="email" onChange={(e) => setEmail(e.target.value)} />
            <input type="password" onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    );
};

export default LoginPage;