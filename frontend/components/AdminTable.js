'use client';

import { useState } from 'react';

export default function AdminTable({ orders, onDelete, onUpdate }) {
  const [filter, setFilter] = useState('');

  const filteredOrders = orders.filter(order =>
    order.productName.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="overflow-x-auto bg-white p-4 rounded shadow">
      <input
        type="text"
        placeholder="Filter by product name"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-2 mb-4 rounded w-full"
      />
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Contact</th>
            <th className="border p-2">Address</th>
            <th className="border p-2">Product</th>
            <th className="border p-2">Quantity</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <tr key={order._id}>
              <td className="border p-2">{order.name}</td>
              <td className="border p-2">{order.email}</td>
              <td className="border p-2">{order.contact}</td>
              <td className="border p-2">{order.address}</td>
              <td className="border p-2">{order.productName}</td>
              <td className="border p-2">
                <input
                  type="number"
                  min="1"
                  value={order.quantity}
                  onChange={(e) => onUpdate(order._id, parseInt(e.target.value))}
                  className="border p-1 rounded w-16"
                />
              </td>
              <td className="border p-2">
                <button onClick={() => onDelete(order._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
