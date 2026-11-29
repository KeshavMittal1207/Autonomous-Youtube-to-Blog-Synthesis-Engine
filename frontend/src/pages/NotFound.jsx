import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Home, Sparkles, AlertTriangle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Profile from "../components/Profile";
import LogOut from "../components/LogOut";
import { setSelectedOption } from "../../utils/redux/slice/selectedOptionSlice.js";

const NotFound = () => {
  const signInButton = useSelector((state) => state.signInButton?.value);
  const logOutButton = useSelector((state) => state.logOutButton?.value);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 flex flex-col">
      <Navbar />

      <main className="flex-1 w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="w-full max-w-3xl text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-red-600 text-white border-2 border-black text-xs sm:text-sm font-bold shadow-sm">
            <AlertTriangle size={16} className="shrink-0" />
            <span>ERROR 404 • ROUTE NOT FOUND</span>
          </div>

          {/* Display 404 Graphic */}
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-extrabold tracking-tight leading-none select-none">
            <span className="text-black">4</span>
            <span className="text-red-600">0</span>
            <span className="text-black">4</span>
          </h1>

          {/* Headline & Copy */}
          <h2 className="mt-4 sm:mt-6 text-2xl sm:text-3xl md:text-4xl font-bold text-black">
            Looks like this video link hit a dead end.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-gray-600 font-semibold max-w-xl mx-auto leading-relaxed">
            The page you’re looking for doesn’t exist, was moved, or the URL
            was typed incorrectly. Jump back home or start synthesizing a new
            YouTube video into a blog.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <Link
              to="/"
              onClick={() => dispatch(setSelectedOption(1))}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-xl text-sm sm:text-base transition shadow-md"
            >
              <Home size={18} />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/blog-creation"
              onClick={() => dispatch(setSelectedOption(4))}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl text-sm sm:text-base transition shadow-md"
            >
              <Sparkles size={18} />
              <span>Create a Blog</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />

      {signInButton && <Profile />}
      {logOutButton && <LogOut />}
    </div>
  );
};

export default NotFound;