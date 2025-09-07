'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/authSlice';

export default function AdminRegister({ onSuccess }) {
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    contactNumber: '',
    shippingAddress: '',
    isAdmin: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(registerUser(form));
  };

  /
  useEffect(() => {
    if (message && onSuccess) {
      onSuccess();
    }
  }, [message, onSuccess]);

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-full">
      <h2 className="text-2xl font-bold mb-4 text-center">Admin Register</h2>

      {error && <p className="text-red-600 text-center mb-2">{error}</p>}
      {message && <p className="text-green-600 text-center mb-2">{message}</p>}

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="border w-full p-2 mb-2 rounded"
        required
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="border w-full p-2 mb-2 rounded"
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="border w-full p-2 mb-2 rounded"
        required
      />
      <input
        name="contactNumber"
        placeholder="Contact Number"
        value={form.contactNumber}
        onChange={handleChange}
        className="border w-full p-2 mb-2 rounded"
      />
      <input
        name="shippingAddress"
        placeholder="Shipping Address"
        value={form.shippingAddress}
        onChange={handleChange}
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
  );
}
