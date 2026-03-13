import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaCloudUploadAlt } from 'react-icons/fa';

export default function ProductForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);

    const API_URL = 'https://vica.website/api/items';

    useEffect(() => {
        if (isEditMode) {
            fetchItemData();
        }
    }, [id]);

    const fetchItemData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
            });
            const item = response.data;
            setFormData({
                name: item.name,
                price: item.price,
                image: null
            });
            setImagePreview(item.image_url);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load product data");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, image: file });
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const token = localStorage.getItem('token');
        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);

        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (isEditMode) {
                data.append('_method', 'PUT');
                await axios.post(`${API_URL}/${id}`, data, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success("Product updated successfully");
            } else {
                await axios.post(API_URL, data, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success("Product created successfully");
            }
            navigate('/');
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Operation failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="content-wrapper">
            <div className="page-title">
                <h2 style={{ fontSize: '2rem' }}>{isEditMode ? 'Edit Product' : 'Add Product'}</h2>
            </div>

            <div className="animate-slide-up" style={{ background: 'white', padding: '3rem', borderRadius: '20px', border: '1px solid #E0E0E0' }}>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem' }}>

                    <div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#606060' }}>Product Name</label>
                            <input
                                name="name"
                                className="form-input"
                                placeholder="Product Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{ background: '#F5F6FA' }}
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: '3rem' }}>
                            <label className="form-label" style={{ color: '#606060' }}>Price</label>
                            <input
                                type="number"
                                name="price"
                                className="form-input"
                                placeholder="Price"
                                value={formData.price}
                                onChange={handleChange}
                                required
                                style={{ background: '#F5F6FA' }}
                            />
                        </div>
                        <button type="submit" className="btn-primary" disabled={loading} style={{ width: '150px' }}>
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                    <div>
                        <label className="form-label" style={{ color: '#606060', marginBottom: '1rem', display: 'block' }}>Product Image</label>
                        <label
                            htmlFor="product-image"
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '100%',
                                height: '300px',
                                border: '2px dashed #9CB5FF',
                                borderRadius: '16px',
                                background: '#F8FAFF',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem' }} />
                            ) : (
                                <div style={{ textAlign: 'center', color: '#4880FF' }}>
                                    <div style={{ background: '#E9F0FF', borderRadius: '50%', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                                        <FaCloudUploadAlt size={40} />
                                    </div>
                                    <p style={{ fontWeight: '600' }}>Click to upload</p>
                                </div>
                            )}
                            <input
                                id="product-image"
                                type="file"
                                name="image"
                                onChange={handleFileChange}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                        </label>
                    </div>
                </form>
            </div>
        </div>
    );
}
