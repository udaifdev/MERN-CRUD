import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosInstance from "../../axios";
import { toast } from "react-toastify";
import { FaArrowLeft } from "react-icons/fa";

const UpdateUser = () => {
    const [name, setName] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [initialImage, setInitialImage] = useState(null);
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchData = async (userId) => {
            try {
                const { data } = await axiosInstance.get(`/admin/getSingleUser/${userId}`);
                setName(data.user.name);
                setInitialImage(data.user.image);
                setEmail(data.user.email);
            } catch (err) {
                if (err.response) {
                    toast.error(err.response.data.error || err.response.data.message || "Failed to load user");
                }
            }
        };
        fetchData(id);
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("email", email);
            if (image) {
                formData.append("image", image);
            }
            await axiosInstance.post(`/admin/updateUser/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            navigate("/adminHome");
            toast.success("User Profile Updated Successfully");
        } catch (err) {
            if (err.response) {
                toast.error(err.response.data.error || err.response.data.message || "Update failed");
            }
        }
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    return (
        <div className="max-w-2xl mx-auto my-8">
            <Link to="/adminHome" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium mb-4 transition-colors">
                <FaArrowLeft /> Back to Dashboard
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Update User Details</h2>
                        <p className="text-sm text-slate-500 mt-1">Modify existing user information</p>
                    </div>
                </div>

                <form className="p-6 sm:p-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="flex flex-col sm:flex-row gap-6">
                        {/* Image Preview Area */}
                        <div className="flex-shrink-0 flex flex-col items-center gap-2">
                            <div className="w-24 h-24 rounded-full border-4 border-slate-50 overflow-hidden bg-slate-100 flex items-center justify-center shadow-sm">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : initialImage ? (
                                    <img src={`http://localhost:5000/uploads/${encodeURIComponent(initialImage)}`} alt="Current" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-slate-400 text-xs">No Image</span>
                                )}
                            </div>
                        </div>

                        <div className="flex-grow space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                                    onChange={(e) => setName(e.target.value)}
                                    value={name}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Update Profile Picture</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer"
                                    onChange={handleImageChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                        <Link to="/adminHome" className="px-6 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            className="px-6 py-2.5 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 focus:ring-4 focus:ring-teal-500/20 shadow-sm transition-all focus:outline-none"
                        >
                            Save Updates
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateUser;
