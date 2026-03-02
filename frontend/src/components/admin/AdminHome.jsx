import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../axios";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../slices/adminSlice";
import Swal from "sweetalert2";
import { FaSearch, FaEdit, FaTrash } from "react-icons/fa";

const AdminHome = () => {
  const [users, setUsers] = useState([]);
  const [filterUsers, setFilterUsers] = useState([]);
  const [deleted, setDeleted] = useState(false);
  const { userInfo } = useSelector((state) => state.user);
  const [searchText, setSearchText] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get("admin/getUsers");
        setUsers(res.data.users);
        setFilterUsers(res.data.users);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [deleted]);

  useEffect(() => {
    const filterUser = users.filter((user) => {
      const regex = new RegExp(searchText, "i");
      return regex.test(user.name);
    });
    setFilterUsers(filterUser);
  }, [searchText, users]);

  const handleDelete = async (userId) => {
    try {
      const result = await Swal.fire({
        title: 'Are you sure?',
        text: 'Do you really want to delete this user?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
      });

      if (result.isConfirmed) {
        const res = await axiosInstance.delete(`admin/deleteUser/${userId}`);
        if (userInfo) {
          if (res.data.userId === userInfo._id) {
            dispatch(logout());
          }
        }
        setDeleted(true);
        toast.success(res.data.message || "User Deleted Successfully");
      }
    } catch (error) {
      toast.error("User was not deleted");
      console.log(error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
      <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-xl font-bold text-slate-800">User Management</h2>

        <div className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Search users by name..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all shadow-sm text-sm"
          />
          <FaSearch className="absolute left-3.5 top-3.5 text-slate-400" />
        </div>
      </div>

      {users.length === 0 ? (
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <FaSearch className="text-2xl text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-800">No users found</h3>
          <p className="text-slate-500 mt-1">The user list is currently empty.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/50 text-slate-600 text-xs uppercase tracking-wider font-semibold">
                <th className="px-6 py-4 border-b border-slate-200">Profile</th>
                <th className="px-6 py-4 border-b border-slate-200">Name</th>
                <th className="px-6 py-4 border-b border-slate-200">Email Address</th>
                <th className="px-6 py-4 border-b border-slate-200">Role</th>
                <th className="px-6 py-4 border-b border-slate-200 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filterUsers.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <img
                      className="h-10 w-10 rounded-full object-cover border border-slate-200 shadow-sm bg-slate-100"
                      src={`http://localhost:5000/uploads/${encodeURIComponent(user.image)}`}
                      alt={user.name}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{user.name}</td>
                  <td className="px-6 py-4 text-slate-500">{user.email}</td>
                  <td className="px-6 py-4">
                    {user.isAdmin ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">Admin</span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">User</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-3">
                      <Link to={`/admin/update/${user._id}`} className="inline-flex items-center justify-center w-8 h-8 text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors">
                        <FaEdit />
                      </Link>
                      {!user.isAdmin && (
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="inline-flex items-center justify-center w-8 h-8 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors focus:outline-none"
                        >
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filterUsers.length === 0 && users.length > 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                    No users matching "{searchText}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminHome;
