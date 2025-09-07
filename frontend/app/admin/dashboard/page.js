'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders, deleteOrder, updateOrderQuantity } from '../../../redux/orderSlice';
import ProtectedRoute from '../../../components/ProtectedRoute';
import AdminTable from '../../../components/AdminTable';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector(state => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleDelete = (id) => dispatch(deleteOrder(id));
  const handleUpdate = (id, quantity) => dispatch(updateOrderQuantity({ orderId: id, quantity }));

  return (
    <ProtectedRoute>
      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
        {loading ? (
          <p>Loading orders...</p>
        ) : (
          <AdminTable orders={orders} onDelete={handleDelete} onUpdate={handleUpdate} />
        )}
      </div>
    </ProtectedRoute>
  );
}
