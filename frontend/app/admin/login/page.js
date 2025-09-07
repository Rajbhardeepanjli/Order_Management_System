'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { adminLogin, registerUser } from '../../../redux/authSlice';
import { useRouter } from 'next/navigation';

export default function AdminAuthPage() {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error, isAuthenticated, message } = useSelector((state) => state.auth);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    contactNumber: '',
    shippingAddress: '',
    isAdmin: true,
  });

  // Handle Login Inputs
  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  // Handle Register Inputs
  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  // Submit Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(adminLogin(loginForm));
    if (adminLogin.fulfilled.match(resultAction)) {
      router.push('/admin/dashboard'); // redirect after successful login
    }
  };

  // Submit Register
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(registerUser(registerForm));
    if (registerUser.fulfilled.match(resultAction)) {
      // after successful register, switch to Login tab
      setActiveTab('login');
      setRegisterForm({
        name: '',
        email: '',
        password: '',
        contactNumber: '',
        shippingAddress: '',
        isAdmin: true,
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Tabs */}
      <div className="flex mb-6 border-b border-gray-300">
        <button
          onClick={() => setActiveTab('login')}
          className={`px-6 py-2 font-semibold ${activeTab === 'login' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
        >
          Login
        </button>
        <button
          onClick={() => setActiveTab('register')}
          className={`px-6 py-2 font-semibold ${activeTab === 'register' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}
        >
          Register
        </button>
      </div>

      {/* Tab Content */}
      <div className="w-80">
        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="bg-white p-6 rounded shadow w-full">
            <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>
            {error && <p className="text-red-600 text-center mb-2">{error}</p>}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={loginForm.email}
              onChange={handleLoginChange}
              className="border w-full p-2 mb-2 rounded"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={handleLoginChange}
              className="border w-full p-2 mb-2 rounded"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 w-full text-white py-2 rounded hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        ) : (
          <>
            {/* Register Form */}
            <form onSubmit={handleRegisterSubmit} className="bg-white p-6 rounded shadow w-full">
              <h2 className="text-2xl font-bold mb-4 text-center">Admin Register</h2>
              {error && <p className="text-red-600 text-center mb-2">{error}</p>}
              {message && <p className="text-green-600 text-center mb-2">{message}</p>}

              <input
                name="name"
                placeholder="Name"
                value={registerForm.name}
                onChange={handleRegisterChange}
                className="border w-full p-2 mb-2 rounded"
                required
              />
              <input
                name="email"
                placeholder="Email"
                value={registerForm.email}
                onChange={handleRegisterChange}
                className="border w-full p-2 mb-2 rounded"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                value={registerForm.password}
                onChange={handleRegisterChange}
                className="border w-full p-2 mb-2 rounded"
                required
              />
              <input
                name="contactNumber"
                placeholder="Contact Number"
                value={registerForm.contactNumber}
                onChange={handleRegisterChange}
                className="border w-full p-2 mb-2 rounded"
              />
              <input
                name="shippingAddress"
                placeholder="Shipping Address"
                value={registerForm.shippingAddress}
                onChange={handleRegisterChange}
                className="border w-full p-2 mb-2 rounded"
              />

              <button
                type="submit"
                className="bg-green-600 w-full text-white py-2 rounded hover:bg-green-700"
                disabled={loading}
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
