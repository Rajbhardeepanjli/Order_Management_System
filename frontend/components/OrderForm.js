'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createOrder } from '../redux/orderSlice';

export default function OrderForm() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: '',
    email: '',
    contact: '',
    address: '',
    productName: '',
    quantity: 1,
    productImage: null,
  });
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("contact", form.contact);
    formData.append("address", form.address);
    formData.append("productName", form.productName);
    formData.append("quantity", form.quantity);
    if (form.productImage) {
      formData.append("productImage", form.productImage); // must match multer field
    }

    try {
      await dispatch(createOrder(formData));
      setSuccess('Order placed successfully!');
      setForm({
        name: '',
        email: '',
        contact: '',
        address: '',
        productName: '',
        quantity: 1,
        productImage: null,
      });
    } catch (err) {
      console.error("Order failed:", err);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4 h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">Place Order</h2>
        {success && <p className="text-green-600 text-center mb-2">{success}</p>}

        <input type="text" name="name" placeholder="Customer Name" value={form.name} onChange={handleChange} className="border w-full p-2 mb-2 rounded" minLength="3" maxLength="30" required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border w-full p-2 mb-2 rounded" required />
        <input type="text" name="contact" placeholder="Contact Number" value={form.contact} onChange={handleChange} className="border w-full p-2 mb-2 rounded" pattern="\d{10}" required />
        <input type="text" name="address" placeholder="Shipping Address" value={form.address} onChange={handleChange} className="border w-full p-2 mb-2 rounded" maxLength="100" required />
        <input type="text" name="productName" placeholder="Product Name" value={form.productName} onChange={handleChange} className="border w-full p-2 mb-2 rounded" minLength="3" maxLength="50" required />
        <input type="number" name="quantity" value={form.quantity} onChange={handleChange} min="1" max="100" className="border w-full p-2 mb-2 rounded" required />
        <input type="file" name="productImage" accept=".jpg,.png" onChange={handleChange} className="border w-full p-2 mb-2 rounded" required />

        <button type="submit" className="bg-blue-600 w-full text-white py-2 rounded hover:bg-blue-700">
          Place Order
        </button>
      </form>
    </div>
  );
}
