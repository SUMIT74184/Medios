import InputIcon from "../Components/InputIcon"; // Assume InputIcon is in the same directory

const Signup = ({ setIsLogin }) => {
  return (
    <div className="p-12 h-full flex flex-col justify-between">
      {/* Header and Switch */}
      <header className="flex justify-between items-center mb-10">
        <div className="text-xl font-bold">-</div> {/* Logo Placeholder */}
        <div className="text-sm text-gray-500">
          Already member?{' '}
          <button 
            onClick={() => setIsLogin(true)} 
            className="text-blue-600 font-semibold hover:underline"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Main Form Content */}
      <div className="flex-grow">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Sign Up</h2>
        <p className="text-gray-500 mb-8">Secure Your Communications with Easymail</p>

        {/* Form Fields */}
        <form onSubmit={(e) => e.preventDefault()}>
          <InputIcon placeholder="user-name" label="name" status="valid" />
          <InputIcon placeholder="example@gmail.com" label="email" status="valid" type="email" />
          <InputIcon placeholder="password" label="Password" status="invalid" type="password" />
          
          {/* Validation Rules Section */}
          <div className="text-xs text-gray-500 mb-6 space-y-1">
            <p>Email</p>
            <p className="text-green-500">✓ Least one number (3-9) or shymbol</p>
            <p className="text-green-500">✓ Lowercase (a-z) and Uppercase (A-Z)</p>
            <p><a href="#" className="text-blue-500 font-semibold hover:underline">Forgot Password?</a></p>
          </div>
          
          <InputIcon placeholder="Re-Type Password" label="retype-password" type="password" />

          {/* Submit Button and Social Login */}
          <div className="flex items-center space-x-4 mt-8">
            <button
              type="submit"
              className="flex-grow flex items-center justify-center py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition"
            >
              Sign Up 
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

export default Signup;