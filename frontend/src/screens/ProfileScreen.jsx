import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { setCredentials } from '../slices/userSlice';
import axiosInstance from '../axios';

const ProfileScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [image, setImage] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);

  useEffect(() => {
    setName(userInfo?.name || '');
    setEmail(userInfo?.email || '');
    if (userInfo?.image) {
      setImagePreview(`http://localhost:5000/uploads/${encodeURIComponent(userInfo.image)}`);
    }
  }, [userInfo]);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const submit_Handle = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match!');
    } else {
      try {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        if (password) formData.append("password", password);
        if (image) formData.append("image", image);

        const res = await axiosInstance.put("/users/profile", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        dispatch(setCredentials(res.data));
        navigate("/profile");
        toast.success("Profile Updated Successfully");
      } catch (err) {
        if (err.response) {
          toast.error(err.response.data.error || err.response.data.message || "Update failed");
        } else {
          toast.error("An error occurred");
        }
      }
    }
  };

  return (
    <FormContainer>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-500 mt-2 flex justify-center items-center gap-2">
          <span className="w-8 h-px bg-gray-300"></span>
          Manage your account details
          <span className="w-8 h-px bg-gray-300"></span>
        </p>
      </div>

      <form onSubmit={submit_Handle} className="space-y-5">

        {/* Profile Picture Section */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative group cursor-pointer mb-2">
            <div className="w-28 h-28 rounded-full border-4 border-blue-50 overflow-hidden bg-gray-100 shadow-inner flex items-center justify-center relative">
              {imagePreview ? (
                <img src={imagePreview} alt="Profile Preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400">No Image</span>
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs font-semibold">Change</span>
              </div>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <p className="text-xs text-gray-500">Click image to upload new picture</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="password">New Password (Optional)</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep current"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="confirmPassword">Confirm New Password</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-600/20 focus:border-blue-500 outline-none transition-all shadow-sm bg-gray-50/50"
          />
        </div>

        <button
          type="submit"
          className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-600/30 text-base font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-[0.98] mt-8"
        >
          Save Changes
        </button>
      </form>
    </FormContainer>
  );
};

export default ProfileScreen;
