import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { toast } from "react-toastify";
import {
  FaCamera,
  FaEdit,
  FaHome,
  FaBoxOpen,
  FaSignOutAlt,
} from "react-icons/fa";
import profileIcon from "../assets/profileIconMern.png";
export default function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState("personal");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Profile
  const [profileImg, setProfileImg] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");

  // Addresses
  const [addresses, setAddresses] = useState([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [modalAddress, setModalAddress] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Orders
  const [orders, setOrders] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!user) return;
    fetchUserData();
    fetchOrders();
  }, []);

  // FETCH USER DATA
  const fetchUserData = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/user/${user._id}`);
      const data = res.data;
      setUserData(data);
      setProfileImg(data.image || profileIcon);
      setFullName(data.name);
      setEmail(data.email);
      setPhone(data.phone || "");
      setGender(data.gender || "female");
      setAddresses(data.addresses || []);
    } catch (err) {
      console.error(err);
    }
  };

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/order/${user._id}`
      );
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // PROFILE IMAGE UPLOAD
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfileImg(reader.result);
    reader.readAsDataURL(file);
  };

  // UPDATE PROFILE
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!/^09\d{9}$/.test(phone)) {
      return alert("Phone number must start with 09 and have 11 digits.");
    }
    try {
      await axios.put(`http://localhost:5000/api/user/${user._id}`, {
        name: fullName,
        email,
        phone,
        gender,
        image: profileImg,
      });
      toast.success("Profile updated successfully!", { autoClose: 1000 });
      fetchUserData();
    } catch (err) {
      console.error(err);
    }
  };

  // ADD OR UPDATE ADDRESS
  const handleSaveAddress = async () => {
    if (!modalAddress.name || !modalAddress.phone || !modalAddress.address) {
      toast.error("Please fill all address fields!");
    }
    if (!/^09\d{9}$/.test(modalAddress.phone)) {
      toast.error("Phone number must start with 09 and have 11 digits.");
    }
    try {
      if (modalType === "add") {
        const res = await axios.post(
          `http://localhost:5000/api/user/${user._id}/address`,
          modalAddress
        );
        setAddresses(res.data);
      } else if (modalType === "update") {
        const res = await axios.put(
          `http://localhost:5000/api/user/${user._id}/address/${selectedAddress._id}`,
          modalAddress
        );
        setAddresses(res.data);
      }
      setShowAddressModal(false);
      setModalAddress({ name: "", phone: "", address: "" });
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE ADDRESS
  const handleDeleteAddress = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/user/${user._id}/address/${selectedAddress._id}`
      );
      setAddresses(res.data);
      setShowDeleteModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  // LOGOUT
  const confirmLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/logout");
    } catch (err) {
      console.error(err);
    }

    localStorage.removeItem("user");
    toast.success("Logged out successfully!");
    setShowLogoutModal(false);

    setTimeout(() => {
      window.location.href = "/login";
    }, 1500);
  };

  if (!userData) return <div className="text-center py-40">Loading...</div>;

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto p-5 pt-16 grid md:grid-cols-[200px_1fr] gap-8">
        <div className="md:col-span-2 text-center pt-4">
          <h1 className="text-4xl font-semibold text-center mb-6 tracking-wide text-[#1E1C36] py-8 rounded-[10px]">
            My Account
          </h1>
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col space-y-2">
          <button
            onClick={() => setActiveTab("personal")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-white transition-colors ${
              activeTab === "personal"
                ? "bg-[#343057]"
                : "bg-[#1E1C36] hover:bg-[#2c2847]"
            }`}
          >
            <FaEdit />
            <span className="text-sm">Personal Details</span>
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-white transition-colors ${
              activeTab === "orders"
                ? "bg-[#343057]"
                : "bg-[#1E1C36] hover:bg-[#2c2847]"
            }`}
          >
            <FaBoxOpen />
            <span className="text-sm">My Orders</span>
          </button>

          <button
            onClick={() => setActiveTab("address")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-white transition-colors ${
              activeTab === "address"
                ? "bg-[#343057]"
                : "bg-[#1E1C36] hover:bg-[#2c2847]"
            }`}
          >
            <FaHome />
            <span className="text-sm">Manage Address</span>
          </button>

          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-2 px-4 py-3 rounded-md font-medium text-white bg-[#1E1C36] hover:bg-[#343057] transition-colors"
          >
            <FaSignOutAlt />
            <span className="text-sm">Logout</span>
          </button>
        </aside>

        <div className="space-y-10">
          {/* PERSONAL TAB */}
          {activeTab === "personal" && (
            <div className="bg-white shadow-lg rounded-lg p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="relative group">
                  <img
                    src={profileImg}
                    alt="Profile"
                    className="w-32 h-32 rounded-full border-4 border-[#1E1C36] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <label className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#1E1C36] flex items-center justify-center text-white cursor-pointer border-2 border-white hover:bg-[#343057] transition-colors">
                    <FaCamera />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>

                <div>
                  <h2 className="text-4xl font-semibold text-[#1E1C36]">
                    {fullName}
                  </h2>
                </div>
              </div>

              <form
                onSubmit={handleProfileUpdate}
                className="grid grid-cols-1 gap-4"
              >
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3"
                  placeholder="09xxxxxxxxx"
                />
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3"
                >
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer-not">Prefer not to say</option>
                </select>
                <button className="bg-[#1E1C36] text-white py-3 rounded-lg font-semibold hover:bg-[#343057] transition-colors mt-2">
                  Update Changes
                </button>
              </form>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white shadow-md rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => {
                    setSelectedOrder(order);
                    setShowOrderModal(true);
                  }}
                >
                  <div>
                    <p className="font-semibold text-[#1E1C36]">
                      {order.items[0]?.name || "No item"}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === "received"
                        ? "bg-green-100 text-green-800"
                        : order.status === "delivery"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-purple-100 text-[#1E1C36]"
                    }`}
                  >
                    {order.status}
                  </div>
                  <div className="font-semibold text-[#1E1C36]">
                    ₱ {order.totalAmount.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ADDRESS TAB */}
          {activeTab === "address" && (
            <div className="space-y-4">
              {addresses.map((addr) => (
                <div
                  key={addr._id}
                  className="bg-white shadow-md rounded-lg p-6 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-[#1E1C36]">{addr.name}</p>
                    <p className="text-gray-500">{addr.phone}</p>
                    <p className="text-gray-500">{addr.address}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setModalType("update");
                        setSelectedAddress(addr);
                        setModalAddress({
                          name: addr.name,
                          phone: addr.phone,
                          address: addr.address,
                        });
                        setShowAddressModal(true);
                      }}
                      className="bg-[#2563EB] text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => {
                        setSelectedAddress(addr);
                        setShowDeleteModal(true);
                      }}
                      className="bg-[#ec2f2f] text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={() => {
                  setModalType("add");
                  setModalAddress({ name: "", phone: "", address: "" });
                  setShowAddressModal(true);
                }}
                className="bg-[#1E1C36] text-white py-2 px-4 rounded hover:bg-[#343057]"
              >
                Add Address
              </button>
            </div>
          )}
        </div>
      </main>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white shadow-xl rounded-lg p-8 w-80 text-center space-y-6 border border-gray-200 pointer-events-auto">
            <h2 className="text-xl font-semibold text-[#1E1C36]">
              Are you sure you want to logout?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmLogout}
                className="bg-[#1E1C36] text-white px-5 py-2 rounded-md font-semibold hover:bg-[#343057]"
              >
                Yes
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="bg-gray-200 text-[#1E1C36] px-5 py-2 rounded-md font-semibold hover:bg-gray-300"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADDRESS MODAL */}
      {showAddressModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white shadow-xl rounded-lg p-8 w-96 pointer-events-auto space-y-4">
            <h2 className="text-xl font-semibold text-[#1E1C36]">
              {modalType === "add" ? "Add Address" : "Update Address"}
            </h2>
            <input
              type="text"
              placeholder="Name"
              value={modalAddress.name}
              onChange={(e) =>
                setModalAddress({ ...modalAddress, name: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Phone"
              value={modalAddress.phone}
              onChange={(e) =>
                setModalAddress({ ...modalAddress, phone: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Address"
              value={modalAddress.address}
              onChange={(e) =>
                setModalAddress({ ...modalAddress, address: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddressModal(false)}
                className="bg-gray-200 text-[#1E1C36] px-4 py-2 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAddress}
                className="bg-[#1E1C36] text-white px-4 py-2 rounded hover:bg-[#343057]"
              >
                {modalType === "add" ? "Add" : "Update"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white shadow-xl rounded-lg p-8 w-80 text-center pointer-events-auto space-y-4">
            <h2 className="text-xl font-semibold text-[#1E1C36]">
              Are you sure you want to delete this address?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDeleteAddress}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Yes
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-200 text-[#1E1C36] px-4 py-2 rounded hover:bg-gray-300"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ORDER STATUS MODAL */}
      {showOrderModal && selectedOrder && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 pointer-events-auto">
          <div className="bg-white shadow-xl rounded-xl p-8 w-[500px] max-w-[95%] pointer-events-auto">
            <h2 className="text-2xl font-semibold text-[#1E1C36] text-center mb-8">
              Delivery Status
            </h2>

            <div className="flex justify-between items-center px-4">
              {["Ordered", "Packed", "Delivery", "Received"].map(
                (status, idx) => {
                  const completed =
                    ["ordered", "packed", "delivery", "received"].indexOf(
                      selectedOrder.status
                    ) >= idx;
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center font-semibold text-white ${
                          completed
                            ? "bg-[#1E1C36]"
                            : "bg-gray-300 text-gray-400"
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <span className="mt-2 text-sm text-center">{status}</span>
                    </div>
                  );
                }
              )}
            </div>

            <div className="flex justify-center mt-6">
              <button
                onClick={() => setShowOrderModal(false)}
                className="bg-[#1E1C36] text-white px-5 py-2 rounded-md hover:bg-[#343057] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
