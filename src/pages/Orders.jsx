import React, { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { dummyOrders } from '../data/dummyData';

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const storedOrders = storage.get('orders', dummyOrders);
        setOrders(storedOrders);
    }, []);

    const handleStatusChange = (id, newStatus) => {
        const newOrders = orders.map(order =>
            order.id === id ? { ...order, status: newStatus } : order
        );
        setOrders(newOrders);
        storage.set('orders', newOrders);
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-success';
            case 'Shipped': return 'bg-info';
            case 'Pending': return 'bg-warning';
            case 'Processing': return 'bg-primary';
            default: return 'bg-secondary';
        }
    };

    return (
        <div className="container-fluid">
            <h2 className="mb-4">Orders</h2>
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>{order.customer}</td>
                                        <td>{order.date}</td>
                                        <td>${order.amount}</td>
                                        <td>
                                            <span className={`badge ${getStatusBadge(order.status)}`}>{order.status}</span>
                                        </td>
                                        <td>
                                            <select
                                                className="form-select form-select-sm"
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                style={{ width: '150px' }}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Processing">Processing</option>
                                                <option value="Shipped">Shipped</option>
                                                <option value="Delivered">Delivered</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Orders;
