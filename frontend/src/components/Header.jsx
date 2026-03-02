import React, { useState, useRef, useEffect } from 'react';
import { FaSignInAlt, FaSignOutAlt, FaUserEdit, FaEye, FaGlasses } from 'react-icons/fa';
import { BiUser, BiLogOut } from 'react-icons/bi';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { logout } from '../slices/userSlice';
import axiosInstance from '../axios';

const Header = () => {
  const { userInfo } = useSelector((state) => state.user);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const imageUrl = userInfo?.image
    ? `http://localhost:5000/uploads/${encodeURIComponent(userInfo.image)}`
    : 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDgwIDgwIj48cmVjdCB3aWR0aD0iODAiIGhlaWdodD0iODAiIGZpbGw9IiM2MzZCMkYiLz48cGF0aCBkPSJNNDAgNDBhMTAgMTAgMCAwIDAtMTAgMTBoMjBhMTAgMTAgMCAwIDAtMTAtMTB6IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI0MCIgY3k9IjI1IiByPSI4IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjMiLz48L3N2Zz4='; // Eyewear themed default avatar

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      await axiosInstance.post('users/logout');
      dispatch(logout());
      toast.success('👋 Successfully logged out!', {
        style: { background: '#636B2F', color: 'white' }
      });
      navigate('/');
    } catch (err) {
      console.log(err);
      toast.error('Failed to logout. Please try again.');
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
    <header className="bg-gradient-to-r from-[#FFFFFF] to-[#F5F5F5] backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-[#636B2F]/20">
      {/* Optical Pattern Decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute left-10 top-1/2 transform -translate-y-1/2 w-20 h-10 border-2 border-[#636B2F] rounded-full"></div>
        <div className="absolute right-10 top-1/2 transform -translate-y-1/2 w-20 h-10 border-2 border-[#636B2F] rounded-full"></div>
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-2 bg-[#636B2F]/30 rounded-full"></div>
      </div>

      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between h-22 items-center">
          {/* Logo with Eyewear Theme */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#636B2F] to-[#3D4721] rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative bg-gradient-to-r from-[#636B2F] to-[#3D4721] p-2.5 rounded-xl">
                  <FaGlasses className="text-white text-xl" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#636B2F] to-[#3D4721] leading-tight">
                  OPTICAL
                </span>
                <span className="text-xs font-medium text-[#636B2F] tracking-widest">
                  CLEAR VISION
                </span>
              </div>
            </Link>
          </div>

          {/* Right Side Navigation */}
          <div className="flex items-center space-x-4">
            {userInfo ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-3 focus:outline-none hover:bg-[#636B2F]/5 p-2 rounded-full transition-all duration-300 group"
                >
                  <span className="text-[#3D4721] font-medium hidden sm:block group-hover:text-[#636B2F] transition">
                    {userInfo.name}
                  </span>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#636B2F] to-[#3D4721] rounded-full blur opacity-30 group-hover:opacity-50 transition"></div>
                    <img
                      src={imageUrl}
                      alt="Profile"
                      className="relative h-12 w-12 rounded-full object-cover shadow-md border-2 border-[#D4DE95] group-hover:border-[#636B2F] transition-all duration-300"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#636B2F] rounded-full border-2 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#D4DE95] rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </button>

                {dropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-3 w-64 rounded-xl shadow-2xl py-2 bg-white/95 backdrop-blur-xl ring-1 ring-[#636B2F]/10 focus:outline-none z-50 border border-[#D4DE95]/30">
                    {/* User Info Header */}
                    <div className="px-4 py-3 border-b border-[#636B2F]/10 mb-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#636B2F] to-[#3D4721] rounded-full flex items-center justify-center">
                          <FaEye className="text-white text-sm" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#636B2F]">Signed in as</p>
                          <p className="text-sm font-bold text-[#3D4721] truncate">{userInfo.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-1 bg-[#D4DE95]/20 rounded-full text-[#3D4721] font-medium">Premium Member</span>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-[#3D4721] hover:bg-[#636B2F]/10 hover:text-[#636B2F] transition-all duration-200 group"
                    >
                      <div className="w-8 h-8 bg-[#636B2F]/10 rounded-lg flex items-center justify-center group-hover:bg-[#636B2F] transition-colors duration-200">
                        <FaUserEdit className="text-[#636B2F] group-hover:text-white transition-colors duration-200" />
                      </div>
                      <div>
                        <p className="font-medium">My Profile</p>
                        <p className="text-xs text-[#636B2F]/70">Manage your account</p>
                      </div>
                    </Link>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        logoutHandler();
                      }}
                      className="w-full text-left flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all duration-200 group border-t border-[#636B2F]/10 mt-2"
                    >
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors duration-200">
                        <BiLogOut className="text-red-600 text-lg" />
                      </div>
                      <div>
                        <p className="font-medium">Sign out</p>
                        <p className="text-xs text-red-500/70">End your session</p>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[#636B2F] hover:text-[#3D4721] font-medium flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#636B2F]/10 border border-transparent hover:border-[#D4DE95]"
                >
                  <BiUser className="text-lg" />
                  <span>Sign In</span>
                </Link>

                <Link
                  to="/register"
                  className="relative group inline-flex items-center gap-2 px-6 py-2.5 font-medium text-white overflow-hidden rounded-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#636B2F]/30"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[#636B2F] to-[#3D4721]"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#D4DE95] to-[#BACO95] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative flex items-center gap-2">
                    <FaEye className="text-sm" />
                    <span>Create Account</span>
                  </span>
                </Link>
              </>
            )}

            {/* Optical Shop Indicator */}
            <div className="hidden lg:flex items-center gap-2 ml-4 pl-4 border-l border-[#636B2F]/20">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#636B2F]/20 to-[#3D4721]/20 rounded-full border-2 border-white flex items-center justify-center">
                  <FaEye className="text-[#636B2F] text-xs" />
                </div>
                <div className="w-8 h-8 bg-gradient-to-br from-[#3D4721]/20 to-[#636B2F]/20 rounded-full border-2 border-white flex items-center justify-center">
                  <FaEye className="text-[#3D4721] text-xs" />
                </div>
              </div>
              <span className="text-xs text-[#636B2F] font-medium tracking-wider">EYEWEAR • SINCE 2024</span>
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
};

export default Header;