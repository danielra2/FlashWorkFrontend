import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { registerUser } from '../../api/authService';
import type { UserType } from '../../interfaces/User';

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Citim rolul din URL (default la WORKER dacă lipsește)
  const roleFromUrl = (searchParams.get('role') as UserType) || 'WORKER';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<UserType>(roleFromUrl);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Trimitem cererea către backend-ul tău (POST /api/users/register)
      await registerUser({ email, password, userType });
      alert("Înregistrare reușită! Acum te poți loga.");
      navigate('/login');
    } catch (err) {
      alert("Eroare la înregistrare. Verifică dacă email-ul este deja folosit.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Creează Cont</h2>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Email</label>
          <input 
            type="email" 
            required 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Parolă</label>
          <input 
            type="password" 
            required 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <span className="block text-gray-700 font-semibold mb-2">Te înregistrezi ca:</span>
          <div className="flex gap-4">
            <label className="flex-1 text-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="radio" name="role" checked={userType === 'WORKER'} onChange={() => setUserType('WORKER')} className="mr-2" />
              Muncitor
            </label>
            <label className="flex-1 text-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="radio" name="role" checked={userType === 'EMPLOYER'} onChange={() => setUserType('EMPLOYER')} className="mr-2" />
              Angajator
            </label>
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition">
          Înregistrare
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;