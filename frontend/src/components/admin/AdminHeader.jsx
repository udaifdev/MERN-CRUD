import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from '../../axios';
import { logout } from "../../slices/adminSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { FaHome, FaUserPlus, FaSignOutAlt, FaShieldAlt } from "react-icons/fa";

const AdminHeader = () => {
  const { adminInfo } = useSelector((state) => state.admin);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    try {
      await axiosInstance.post("admin/logout");
      dispatch(logout());
      navigate("/admin");
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.error || err.response.data.message || "Logout failed");
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-slate-900 text-slate-100 shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-22 items-center">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="bg-teal-500 text-slate-900 p-2 rounded-lg">
              <FaShieldAlt className="text-xl" />
            </div>
            <Link to="/adminHome" className="text-xl font-bold tracking-tight text-white hover:text-teal-400 transition-colors">
              Admin Portal
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/adminHome" className="flex items-center gap-2 text-sm font-medium hover:text-teal-400 transition-colors">
              <FaHome /> Dashboard
            </Link>
            <Link to="/addUser" className="flex items-center gap-2 text-sm font-medium hover:text-teal-400 transition-colors">
              <FaUserPlus /> Add User
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {adminInfo && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-3 focus:outline-none hover:bg-slate-800 p-1.5 rounded-full transition"
                >
                  <img
                    className="h-10 w-10 rounded-full object-cover border-2 border-teal-500 shadow-sm shadow-teal-500/30 bg-slate-800"
                    src={`http://localhost:5000/uploads/${encodeURIComponent(adminInfo.image)}`}
                    alt="Admin"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </button>

                {dropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-3 w-48 rounded-xl shadow-xl shadow-black/20 py-2 bg-white ring-1 ring-slate-200 focus:outline-none z-50 text-slate-800">
                    <div className="px-4 py-2 border-b border-slate-100 mb-1">
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Signed in as Administrator</p>
                    </div>
                    <div className="md:hidden">
                      <Link to="/adminHome" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-50 transition-colors">
                        <FaHome className="text-slate-400" /> Dashboard
                      </Link>
                      <Link to="/addUser" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-50 transition-colors">
                        <FaUserPlus className="text-slate-400" /> Add User
                      </Link>
                      <div className="border-t border-slate-100 my-1"></div>
                    </div>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors mt-1"
                    >
                      <FaSignOutAlt className="text-red-400" /> Secure Sign out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default AdminHeader;
