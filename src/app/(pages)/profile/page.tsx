"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { Loader, MapPin, Phone, Plus, Trash2, Home } from "lucide-react"; // 💡 قمت بإضافة أيقونات جديدة
import { Card } from "@/components/ui/card";
import { getClientToken } from "@/app/Helpers/clientAuth";

// 1. Validation Schema (PASSWORD) - القديم كما هو
const passwordChangeSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Current password must be at least 6 characters")
      .nonempty("Current password is required"),
    password: z
      .string()
      .min(6, "New password must be at least 6 characters")
      .nonempty("New password is required"),
    rePassword: z.string().nonempty("Confirmation is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

// 🆕 2. Validation Schema (ADDRESS) - الجديد
const addressSchema = z.object({
  name: z.string().min(1, "Address name is required (e.g., Home, Work)"),
  details: z.string().min(1, "Details are required"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
  city: z.string().min(1, "City is required"),
});

type PasswordChangeForm = z.infer<typeof passwordChangeSchema>;
type AddressForm = z.infer<typeof addressSchema>;

// 🆕 تعريف شكل داتا العنوان الراجعة من الـ API
interface AddressData {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

export default function Profile() {
  // States القديمة
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // 🆕 States الجديدة للعناوين
  const [addresses, setAddresses] = useState<AddressData[]>([]);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(false);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [addressMsg, setAddressMsg] = useState({ type: "", text: "" }); // رسائل خاصة بالعناوين

  const API_ENDPOINT =
    "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword";
  const ADDRESS_API_ENDPOINT =
    "https://ecommerce.routemisr.com/api/v1/addresses";

  // Form القديم
  const form = useForm<PasswordChangeForm>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
  });

  // 🆕 Form الجديد للعناوين
  const addressForm = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      name: "",
      details: "",
      phone: "",
      city: "",
    },
  });

  const showMsg = (type: "error" | "success", text: string) =>
    setMessage({ type, text });
  const showAddressMsg = (type: "error" | "success", text: string) =>
    setAddressMsg({ type, text });

  // ----------------------- OLD LOGIC (Password) -----------------------
  async function handleChangePassword(data: PasswordChangeForm) {
    setIsLoading(true);
    setMessage({ type: "", text: "" });

    const token = getClientToken();
    console.log("🔑 Current Token being sent:", token);

    if (!token) {
      showMsg(
        "error",
        "You are not logged in (Token missing). Please logout and login again."
      );
      setIsLoading(false);
      return;
    }

    try {
      const res = await axios.put(
        API_ENDPOINT,
        {
          currentPassword: data.currentPassword,
          password: data.password,
          rePassword: data.rePassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            token: token,
          },
        }
      );

      if (res.data.message === "success") {
        showMsg(
          "success",
          "Password changed successfully! Please log in again."
        );
        form.reset();

        if (typeof window !== "undefined") localStorage.removeItem("userToken");

        setTimeout(() => {
          setIsModalOpen(false);
          window.location.href = "/login";
        }, 2000);
      }
    } catch (err: any) {
      console.error("API Error:", err.response);
      const errorMessage =
        err.response?.data?.errors?.message ||
        err.response?.data?.message ||
        "Failed to change password.";

      if (err.response?.status === 401) {
        showMsg(
          "error",
          "Session expired. Please log out and log in again to refresh your token."
        );
      } else {
        showMsg("error", errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  }

  // ----------------------- 🆕 NEW LOGIC (Addresses) -----------------------

  // 1. دالة جلب العناوين
  const getAllAddresses = async () => {
    const token = getClientToken();
    if (!token) return;

    setIsLoadingAddresses(true);
    try {
      const res = await axios.get(ADDRESS_API_ENDPOINT, {
        headers: { token: token },
      });
      // الـ API بترجع الداتا في مصفوفة داخل data
      setAddresses(res.data.data);
    } catch (err) {
      console.error("Failed to fetch addresses", err);
    } finally {
      setIsLoadingAddresses(false);
    }
  };

  // تشغيل جلب العناوين عند فتح الصفحة
  useEffect(() => {
    getAllAddresses();
  }, []);

  // 2. دالة إضافة عنوان جديد
  const handleAddAddress = async (data: AddressForm) => {
    setIsAddingAddress(true);
    setAddressMsg({ type: "", text: "" });

    const token = getClientToken();
    if (!token) {
      showAddressMsg("error", "Token missing. Please login.");
      setIsAddingAddress(false);
      return;
    }

    try {
      const res = await axios.post(ADDRESS_API_ENDPOINT, data, {
        headers: { token: token },
      });

      if (
        res.data.status === "success" ||
        res.data.message === "Address added successfully"
      ) {
        showAddressMsg("success", "Address added successfully!");
        // تحديث القائمة بالبيانات الجديدة الراجعة من السيرفر
        setAddresses(res.data.data);
        addressForm.reset();
        // إغلاق المودال بعد ثانية ونصف
        setTimeout(() => {
          setIsAddressModalOpen(false);
          setAddressMsg({ type: "", text: "" });
        }, 1500);
      }
    } catch (err: any) {
      console.error(err);
      showAddressMsg(
        "error",
        err.response?.data?.message || "Failed to add address"
      );
    } finally {
      setIsAddingAddress(false);
    }
  };

  // 3. دالة مسح العنوان
  const handleDeleteAddress = async (addressId: string) => {
    // تأكيد بسيط قبل المسح
    if (!confirm("Are you sure you want to remove this address?")) return;

    const token = getClientToken();
    if (!token) return;

    try {
      const res = await axios.delete(`${ADDRESS_API_ENDPOINT}/${addressId}`, {
        headers: { token: token },
      });

      if (
        res.data.status === "success" ||
        res.data.message === "Address removed successfully"
      ) {
        // تحديث القائمة
        setAddresses(res.data.data);
        alert("Address removed successfully");
      }
    } catch (err) {
      console.error("Failed to delete address", err);
      alert("Failed to delete address");
    }
  };

  // ----------------------- UI COMPONENTS -----------------------

  // Old Password Modal
  const PasswordModal = () => (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center ${
        isModalOpen ? "" : "hidden"
      }`}
    >
      <Card className="p-6 w-full max-w-md bg-white shadow-xl rounded-lg">
        <h2 className="text-xl font-bold mb-4">Change Your Password</h2>

        {message.text && (
          <div
            className={`p-2 mb-4 text-sm rounded text-center ${
              message.type === "error"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {message.text}
          </div>
        )}

        <form
          onSubmit={form.handleSubmit(handleChangePassword)}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium mb-1">
              Current Password
            </label>
            <input
              {...form.register("currentPassword")}
              type="password"
              className="w-full p-2 border rounded"
            />
            {form.formState.errors.currentPassword && (
              <span className="text-xs text-red-500">
                {form.formState.errors.currentPassword.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              New Password
            </label>
            <input
              {...form.register("password")}
              type="password"
              className="w-full p-2 border rounded"
            />
            {form.formState.errors.password && (
              <span className="text-xs text-red-500">
                {form.formState.errors.password.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm New Password
            </label>
            <input
              {...form.register("rePassword")}
              type="password"
              className="w-full p-2 border rounded"
            />
            {form.formState.errors.rePassword && (
              <span className="text-xs text-red-500">
                {form.formState.errors.rePassword.message}
              </span>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 text-white bg-purple-600 rounded"
            >
              {isLoading ? (
                <Loader className="animate-spin w-5 h-5" />
              ) : (
                "Change Password"
              )}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );

  // 🆕 New Address Modal
  const AddressModal = () => (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center ${
        isAddressModalOpen ? "" : "hidden"
      }`}
    >
      <Card className="p-6 w-full max-w-md bg-white shadow-xl rounded-lg">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-purple-600" /> Add New Address
        </h2>

        {addressMsg.text && (
          <div
            className={`p-2 mb-4 text-sm rounded text-center ${
              addressMsg.type === "error"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {addressMsg.text}
          </div>
        )}

        <form
          onSubmit={addressForm.handleSubmit(handleAddAddress)}
          className="space-y-3"
        >
          <div>
            <label className="block text-sm font-medium mb-1">
              Address Name (e.g. Home, Work)
            </label>
            <input
              {...addressForm.register("name")}
              type="text"
              placeholder="Home"
              className="w-full p-2 border rounded"
            />
            {addressForm.formState.errors.name && (
              <span className="text-xs text-red-500">
                {addressForm.formState.errors.name.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Details (Street, Building, Flat)
            </label>
            <input
              {...addressForm.register("details")}
              type="text"
              placeholder="123 Main St..."
              className="w-full p-2 border rounded"
            />
            {addressForm.formState.errors.details && (
              <span className="text-xs text-red-500">
                {addressForm.formState.errors.details.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Phone Number
            </label>
            <input
              {...addressForm.register("phone")}
              type="tel"
              placeholder="01xxxxxxxxx"
              className="w-full p-2 border rounded"
            />
            {addressForm.formState.errors.phone && (
              <span className="text-xs text-red-500">
                {addressForm.formState.errors.phone.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input
              {...addressForm.register("city")}
              type="text"
              placeholder="Cairo"
              className="w-full p-2 border rounded"
            />
            {addressForm.formState.errors.city && (
              <span className="text-xs text-red-500">
                {addressForm.formState.errors.city.message}
              </span>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAddressModalOpen(false)}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isAddingAddress}
              className="px-4 py-2 text-white bg-purple-600 rounded flex items-center gap-2"
            >
              {isAddingAddress ? (
                <Loader className="animate-spin w-4 h-4" />
              ) : (
                "Save Address"
              )}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );

  return (
    <div className="p-5 container mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">👤 Profile</h1>
      </div>

      {/* 1. قسم تغيير الباسورد (القديم) */}
      <div className="mb-10 p-6 border rounded-lg bg-gray-50 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Security</h2>
        <button
          onClick={() => {
            setIsModalOpen(true);
            form.reset();
            setMessage({ type: "", text: "" });
          }}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 transition"
        >
          Change Your Password
        </button>
      </div>

      {/* 🆕 2. قسم العناوين الجديد */}
      <div className="mb-10">
        <div className="flex justify-between items-end border-b pb-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <MapPin className="text-purple-600" /> Your Addresses
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Manage your shipping addresses
            </p>
          </div>
          <button
            onClick={() => {
              setIsAddressModalOpen(true);
              addressForm.reset();
              setAddressMsg({ type: "", text: "" });
            }}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <Plus size={18} /> Add New Address
          </button>
        </div>

        {/* عرض العناوين */}
        {isLoadingAddresses ? (
          <div className="flex justify-center py-10">
            <Loader className="animate-spin text-purple-600" />
          </div>
        ) : addresses.length === 0 ? (
          <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
            <Home className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>No addresses found. Add one now!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addresses.map((addr) => (
              <div
                key={addr._id}
                className="border rounded-xl p-5 shadow-sm hover:shadow-md transition bg-white relative group"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg text-gray-800">
                    {addr.name}
                  </h3>
                  <button
                    onClick={() => handleDeleteAddress(addr._id)}
                    className="text-gray-400 hover:text-red-500 transition p-1"
                    title="Remove Address"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <MapPin
                      size={16}
                      className="mt-0.5 text-purple-600 shrink-0"
                    />
                    <span>
                      {addr.details}, {addr.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-purple-600 shrink-0" />
                    <span>{addr.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* المودالز */}
      <PasswordModal />
      <AddressModal />
    </div>
  );
}
