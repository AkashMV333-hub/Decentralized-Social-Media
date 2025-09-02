import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/Navbar';

export default function ProfilePage() {
  const [myPosts, setMyPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');
  const username = userEmail?.split('@')[0] || 'User';

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      const allPosts = JSON.parse(localStorage.getItem('posts')) || [];
      const userPosts = allPosts.filter((post) => post.user === userEmail);
      setMyPosts(userPosts);
      setIsLoading(false);
    }, 800);
  }, [userEmail]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Profile Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-6">
              <div className="relative">
                <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-4xl font-bold">
                  {username.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-md">
                  <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                    <div className="h-2 w-2 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{username}</h1>
                    <p className="text-gray-500 mt-1 flex items-center">
                      <UserCircleIcon className="h-5 w-5 mr-1" />
                      {userEmail}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/feed')}
                    className="mt-4 md:mt-0 flex items-center space-x-1 px-4 py-2 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors duration-200"
                  >
                    <ArrowLeftIcon className="h-5 w-5" />
                    <span>Back to Feed</span>
                  </button>
                </div>
                
                <div className="flex space-x-8 mt-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{myPosts.length}</p>
                    <p className="text-gray-500 text-sm">Posts</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">0</p>
                    <p className="text-gray-500 text-sm">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">0</p>
                    <p className="text-gray-500 text-sm">Following</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm p-5 animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-lg"></div>
                </div>
              ))}
            </div>
          ) : myPosts.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xs p-8 text-center">
              <div className="mx-auto w-48 h-48 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No Posts Yet</h3>
              <p className="text-gray-500 mb-6">Share your first post and start connecting with others</p>
              <button
                onClick={() => navigate('/upload')}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Create your first post
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myPosts.map((post, index) => (
                <PostCard key={index} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

