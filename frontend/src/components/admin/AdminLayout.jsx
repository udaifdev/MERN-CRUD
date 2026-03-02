import { Outlet } from 'react-router-dom';
import AdminHeader from './AdminHeader.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
            <AdminHeader />
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
            <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
