import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';

const AuthPage = () => {
  // Local state to toggle between Login and Signup forms
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div
      className="w-full max-w-6xl h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden grid"
      style={{ gridTemplateColumns: '3fr 2fr' }} // Custom grid split: 60% for form, 40% for visual
    >
      {isLogin ? (
        <Login setIsLogin={setIsLogin} />
      ) : (
        <Signup setIsLogin={setIsLogin} />
      )}
    </div>
  );
};

export default AuthPage;