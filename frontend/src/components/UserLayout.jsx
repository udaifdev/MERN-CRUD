import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 font-sans">
            <Header />
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
            <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Outlet />
            </main>
        </div>
    );
};

export default UserLayout;
