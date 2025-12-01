import React, { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { dummyProducts } from '../data/dummyData';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({ id: '', name: '', price: '', category: '', stock: '' });

    useEffect(() => {
        const storedProducts = storage.get('products', dummyProducts);
        setProducts(storedProducts);
    }, []);

    const saveProducts = (newProducts) => {
        setProducts(newProducts);
        storage.set('products', newProducts);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            const newProducts = products.filter(p => p.id !== id);
            saveProducts(newProducts);
        }
    };

    const handleEdit = (product) => {
        setCurrentProduct(product);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleAdd = () => {
        setCurrentProduct({ id: '', name: '', price: '', category: '', stock: '' });
        setIsEditing(false);
        setShowForm(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            const newProducts = products.map(p => p.id === currentProduct.id ? currentProduct : p);
            saveProducts(newProducts);
        } else {
            const newProduct = { ...currentProduct, id: Date.now() };
            saveProducts([...products, newProduct]);
        }
        setShowForm(false);
    };

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Products</h2>
                <button className="btn btn-primary" onClick={handleAdd}><FaPlus /> Add Product</button>
            </div>

            {showForm && (
                <div className="card mb-4">
                    <div className="card-header">{isEditing ? 'Edit Product' : 'Add Product'}</div>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={currentProduct.name}
                                        onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Price</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={currentProduct.price}
                                        onChange={e => setCurrentProduct({ ...currentProduct, price: Number(e.target.value) })}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Category</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={currentProduct.category}
                                        onChange={e => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Stock</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={currentProduct.stock}
                                        onChange={e => setCurrentProduct({ ...currentProduct, stock: Number(e.target.value) })}
                                        required
                                    />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-success me-2">Save</button>
                            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                        </form>
                    </div>
                </div>
            )}

            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Category</th>
                                    <th>Stock</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id}>
                                        <td>{product.id}</td>
                                        <td>{product.name}</td>
                                        <td>${product.price}</td>
                                        <td>{product.category}</td>
                                        <td>{product.stock}</td>
                                        <td>
                                            <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(product)}><FaEdit /></button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product.id)}><FaTrash /></button>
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

export default Products;
