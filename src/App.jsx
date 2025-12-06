import { Routes, Route } from 'react-router-dom';
import Dashboard from './Pages/Dashboard';
import AuthPage from './Pages/AuthPage';
import './index.css';
import VisualSection from './Components/VisualSection';

// ... imports
console.log("Debug Components:", { Dashboard, AuthPage, VisualSection });

function App() {
  return (
    <div className="min-h-screen bg-gray-200 p-8 flex items-center justify-center font-sans">
      <Routes>
        {/* Route 1: The Authentication View (Login/Signup/Visual Layout) */}
        <Route
          path='/'
          element={
            <div className="flex w-full max-w-4xl bg-white shadow-lg rounded-xl overflow-hidden">
              <AuthPage />
              <VisualSection /> {/* Renders ONLY on the root route '/' */}
            </div>
          }
        />

        {/* Route 2: The Protected Dashboard View */}
        <Route path='/dashboard' element={<Dashboard />} />

        {/* Optional: Add a 404/Catch-all page */}
        <Route path='*' element={<h1>404 Not Found</h1>} />
      </Routes>
    </div>
  );
}

export default App;