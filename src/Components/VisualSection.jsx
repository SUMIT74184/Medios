import React from 'react'

const VisualSection = () => {
  return (
    <div className="relative h-full w-full p-12 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600">
      {/* Abstract Shapes (for background effect) */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-700/30 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-700/30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      
      {/* Content Cards */}
      <div className="relative space-y-8 z-10">
        <div className="bg-white/90 p-6 rounded-xl shadow-lg backdrop-blur-sm">
          <h3 className="text-gray-600 text-sm font-semibold">Inbox</h3>
          <p className="text-4xl font-bold text-gray-900 mt-1">176,18</p>
          <div className="h-10 mt-3 w-full bg-gray-200 rounded-full relative">
            {/* Placeholder graph line */}
            <div className="absolute inset-y-0 w-3/4 bg-blue-500 rounded-full"></div>
            <span className="absolute right-0 top-1/2 transform -translate-y-1/2 text-xs font-semibold px-2 py-1 bg-white rounded-full shadow-md">
              45
            </span>
          </div>
        </div>
        
        <div className="flex justify-around">
          {/* Placeholder Social Icons */}
          <div className="w-16 h-16 bg-white/90 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-sm border-2 border-pink-500/50">
            <span className="text-3xl">📸</span>
          </div>
          <div className="w-16 h-16 bg-white/90 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-sm border-2 border-green-500/50">
            <span className="text-3xl">🎵</span>
          </div>
        </div>
        
        <div className="bg-white/90 p-6 rounded-xl shadow-lg backdrop-blur-sm mt-8">
          <div className="flex items-center space-x-4 mb-2">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg"></div>
            <div className="space-y-1">
              <div className="w-20 h-2 bg-gray-300 rounded"></div>
              <div className="w-16 h-2 bg-gray-300 rounded"></div>
            </div>
          </div>
          <h4 className="font-bold text-gray-800">Your data, your rules</h4>
          <p className="text-xs text-gray-500 mt-1">
            Our data belongs to you and our encryption ensures that.
          </p>
        </div>
      </div>
    </div>
  );
};

// 🌟 YOU MUST HAVE THIS LINE TO MAKE THE COMPONENT USABLE! 🌟
export default VisualSection;