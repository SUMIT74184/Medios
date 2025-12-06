import InputIcon from "../Components/InputIcon";

import { useNavigate } from "react-router-dom";

const Login = ({ setIsLogin }) => {

  const navigate=useNavigate();

  const handleLogin=(e)=>{
    e.preventDefault()
    console.log("lOGIN.....")
    navigate('/dashboard');
  }


  return (
    <div className="p-12 h-full flex flex-col justify-between">
      {/* Header and Switch */}
      <header className="flex justify-between items-center mb-10">
        <div className="text-xl font-bold">-</div> {/* Logo Placeholder */}
        <div className="text-sm text-gray-500">
          Not a member?{' '}
          <button 
            onClick={() => setIsLogin(false)} 
            className="text-blue-600 font-semibold hover:underline"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Main Form Content */}
      <div className="flex-grow">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Sign In</h2>
        <p className="text-gray-500 mb-8">Access Your Secure Easymail Account</p>

        {/* Form Fields (Simplified for Login) */}
        <form onSubmit={handleLogin}>
          <InputIcon placeholder="Enter Email" label="email" type="email" />
          <InputIcon placeholder="Enter Password" label="password" type="password" />
          
          <div className="flex justify-end text-sm mt-2 mb-8">
             <a href="#" className="text-blue-500 font-semibold hover:underline">Forgot Password?</a>
          </div>

          {/* Submit Button and Social Login */}
          <div className="flex items-center space-x-4 mt-8">
            <button 
              type="submit"
              className="flex-grow flex items-center justify-center py-3 bg-blue-600
               text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition"
            >
              Login
              <span className="ml-2">→</span>
            </button>
            <span className="text-gray-400">Or</span>
            {/* Placeholder Social Icons */}
            <button className="p-3 border rounded-xl hover:bg-gray-50 transition">
              <span className="text-xl">🇬</span>
            </button>
            <button className="p-3 border rounded-xl hover:bg-gray-50 transition">
              <span className="text-xl">🇫</span>
            </button>
          </div>
        </form>
      </div>

      {/* Footer / Language Switch */}
      <footer className="mt-10">
        <div className="flex items-center text-sm text-gray-500">
          <span className="mr-2">🇬🇧</span> ENG 
          <span className="ml-1 text-xs">▲</span>
        </div>
      </footer>
    </div>
  );
};

export default Login;