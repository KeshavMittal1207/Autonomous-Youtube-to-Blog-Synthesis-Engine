import React, { useState } from "react";
import Navbar from "../components/Navbar";
import OTPInput from "react-otp-input";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const OtpVerificationPage = () => {
  const [otp, setOtp] = useState("");
  const { email } = useParams();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();
  const submitHandler = async () => {
    try {
      if (otp.length < 6) {
        toast.error("OTP should contain atleast 6 digits");
        return;
      }

      for (let i = 0; i < otp.length; i++) {
        if (!(otp[i] >= "0" && otp[i] <= "9")) {
          toast.error("Otp should only contain numbers");
          return;
        }
      }

      const otpData = { email, otp, auth: "local" };
      const response = await fetch(`${VITE_BACKEND_URL}/otp-verification`, {
        method: "POST",
        body: JSON.stringify(otpData),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("email", email);
        document.cookie = "token = " + data.token;
        toast.success("Account Created Successfully");
        navigate("/");
        return;
      } else {
        toast.error("Account Not Created");
      }
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 w-full flex justify-center items-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md bg-gray-100 rounded-2xl p-6 sm:p-8 shadow-md">
          <h1 className="text-xl sm:text-2xl font-bold text-center text-black">
            OTP Verification
          </h1>
          <h2 className="text-xs sm:text-sm text-center text-gray-600 mt-1.5">
            Please type the OTP sent to your email address
          </h2>

          <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            renderInput={(props) => <input {...props} />}
            inputStyle="h-10 w-9 sm:h-12 sm:w-11! border-2 border-black focus:border-red-600 outline-none rounded-lg text-black text-center font-bold text-base sm:text-lg bg-white transition"
            containerStyle="w-full flex justify-center gap-1.5 sm:gap-3 mt-6"
          />

          <button
            type="button"
            onClick={submitHandler}
            className="w-full py-2.5 px-4 mt-6 bg-black hover:bg-gray-800 transition cursor-pointer font-bold text-white flex justify-center items-center rounded-lg text-sm sm:text-base"
          >
            Submit
          </button>
        </div>
      </main>
    </div>
  );
};

export default OtpVerificationPage;
