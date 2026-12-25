
import { useState } from "react";
import { useNavigate, Link  } from "react-router-dom";
import { Users, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        const success = login(email, password);

        if (success) {
            navigate("/");
        } else {
            setError("Invalid email or password!");
            setIsLoading(false);
        }
    };


  return (
    
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-200">
            <Users size={32} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-slate-800 mt-4">
            EMS
          </h1>

          <p className="text-slate-500 text-sm mt-1">
            Employee Management System
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-800">
              Welcome Back!
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Please sign in to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />


                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
               {error && (
                    <p className="text-red-500 text-sm mt-2">
                        {error}
                    </p>
                )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="accent-blue-600"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition shadow-md shadow-blue-200"
                >
                {isLoading ? "Signing in..." : "Sign In"}
            </button>

            <p className="text-center text-sm text-slate-500 mt-6">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                    Sign Up
                </Link>
            </p>

          </form>

          <p className="text-center text-xs text-slate-400 mt-7">
            Employee Management System © 2026
          </p>

        </div>
      </div>
    </div>
  );
}


export default Login;
