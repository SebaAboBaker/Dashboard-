import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function SharedLayout() {
    const location = useLocation();
    let title = "Products";
    if (location.pathname === '/products/add') {
        title = "Products / Add";
    } else if (location.pathname.startsWith('/products/edit')) {
        title = "Products / Edit";
    }

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="main-area">
                <Topbar title={title} />
                <Outlet />
            </main>
        </div>
    );
}
