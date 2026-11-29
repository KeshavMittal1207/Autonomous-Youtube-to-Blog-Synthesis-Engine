import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Edit2 } from "lucide-react";
import { toast } from "react-toastify";

const EditProfile = () => {
  const profileData = useSelector((state) => state.profileData.value);
  const [name, setName] = useState(profileData.payload.name);
  const [profilePic, setProfilePic] = useState(profileData.payload.profilePic);
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate("/");

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      const formData = new FormData();
      formData.append("name", name);
      formData.append("profilePic", profilePic);
      const response = await fetch(
        `${VITE_BACKEND_URL}/edit-profile/${localStorage.getItem("email")}`,
        {
          credentials: "include",
          method: "PATCH",
          body: formData,
        },
      );

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();

      if (data.success) {
        toast.success("Profile Updated Successfully");
        navigate("/");
        return;
      }

      toast.error("Profile Not Updated");
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100">
      <Navbar />

      <main className="w-full py-8 sm:py-12 px-4 sm:px-6 flex justify-center items-center">
        <div className="w-full max-w-lg border-4 border-black rounded-2xl bg-white p-6 sm:p-8 lg:p-10 shadow-lg">
          <div className="font-bold text-2xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8 flex justify-center items-center gap-x-2.5 text-center">
            <Edit2 className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <h1>Edit Profile</h1>
          </div>

          <form className="w-full font-semibold space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm sm:text-base text-gray-800 mb-1.5"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                className="w-full border-4 border-red-600 py-2.5 px-3.5 rounded-2xl outline-none text-sm sm:text-base focus:border-black transition"
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm sm:text-base text-gray-800 mb-1.5"
              >
                Email Address
              </label>
              <input
                type="text"
                id="email"
                value={profileData?.payload?.email || ""}
                readOnly
                className="w-full border-4 border-red-600 py-2.5 px-3.5 rounded-2xl opacity-60 outline-none text-sm sm:text-base cursor-not-allowed bg-gray-100"
              />
            </div>

            {profileData?.payload?.password && (
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm sm:text-base text-gray-800 mb-1.5"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={profileData.payload.password}
                  readOnly
                  className="w-full border-4 border-red-600 py-2.5 px-3.5 rounded-2xl opacity-60 outline-none text-sm sm:text-base cursor-not-allowed bg-gray-100"
                />
              </div>
            )}

            <div>
              <span className="block text-sm sm:text-base text-gray-800 mb-1.5">
                Profile Image
              </span>
              <input
                type="file"
                id="profileImage"
                className="hidden"
                onChange={(event) => setProfilePic(event.target.files[0])}
              />
              <label
                htmlFor="profileImage"
                className="w-full border-2 border-red-600 bg-gray-200 hover:bg-gray-300 transition cursor-pointer py-2.5 px-4 rounded-xl font-bold text-sm sm:text-base flex justify-center items-center text-center"
              >
                Select Profile Picture
              </label>
            </div>

            <button
              type="button"
              onClick={submitHandler}
              className="w-full bg-red-600 hover:bg-red-700 transition cursor-pointer py-3 px-6 font-bold text-white rounded-xl text-sm sm:text-base shadow-sm mt-2"
            >
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
