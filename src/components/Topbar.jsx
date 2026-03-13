import { FaChevronDown } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
export default function Topbar({ title }) {
    const { user } = useAuth();
    return (
        <header className="top-header" style={{ justifyContent: 'space-between' }}>
            <div style={{ fontWeight: '700', fontSize: '1.2rem' }}>{title}</div>

            <div className="user-profile">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <img src={user?.profile_image_url || "https://via.placeholder.com/40"} alt="User" className="user-avatar" />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>{user?.first_name || 'Admin'}</span>
                        <span style={{ fontSize: '0.8rem', color: '#606060' }}>Admin</span>
                    </div>
                    <FaChevronDown size={10} color="#606060" />
                </div>
            </div>
        </header>
    );
}
