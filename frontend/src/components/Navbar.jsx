import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { HomeIcon, PlusCircleIcon, UserCircleIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('userEmail');
    navigate('/');
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="bg-white shadow-sm px-6 py-3 flex justify-between items-center sticky top-0 z-50">
        <Link to="/feed" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">MS</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent">MySocial</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/feed" 
            className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors duration-200"
          >
            <HomeIcon className="h-5 w-5" />
            <span className="font-medium">Feed</span>
          </Link>
          
          <Link 
            to="/upload" 
            className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors duration-200"
          >
            <PlusCircleIcon className="h-5 w-5" />
            <span className="font-medium">Upload</span>
          </Link>
          
          <Link 
            to="/profile" 
            className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors duration-200"
          >
            <UserCircleIcon className="h-5 w-5" />
            <span className="font-medium">Profile</span>
          </Link>
          
          <button
            onClick={handleLogout}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-md transition-all duration-200"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-600 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg py-2 px-4 absolute w-full z-40">
          <Link 
            to="/feed" 
            className="flex items-center space-x-2 py-3 px-2 text-gray-700 hover:bg-gray-50 rounded-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            <HomeIcon className="h-5 w-5 text-blue-500" />
            <span>Feed</span>
          </Link>
          
          <Link 
            to="/upload" 
            className="flex items-center space-x-2 py-3 px-2 text-gray-700 hover:bg-gray-50 rounded-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            <PlusCircleIcon className="h-5 w-5 text-blue-500" />
            <span>Upload</span>
          </Link>
          
          <Link 
            to="/profile" 
            className="flex items-center space-x-2 py-3 px-2 text-gray-700 hover:bg-gray-50 rounded-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            <UserCircleIcon className="h-5 w-5 text-blue-500" />
            <span>Profile</span>
          </Link>
          
          <button
            onClick={() => {
              handleLogout();
              setIsMenuOpen(false);
            }}
            className="flex items-center space-x-2 py-3 px-2 text-gray-700 hover:bg-gray-50 rounded-lg w-full text-left"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5 text-red-500" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </>
  );
}
