import { useState, useEffect } from 'react';
import { HeartIcon, ChatBubbleLeftIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

export default function PostCard({ post, index }) {
  // Initialize state with proper fallbacks
  const [likes, setLikes] = useState(() => post?.likes || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(() => post?.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [error, setError] = useState(null);

  // Load initial state safely
  useEffect(() => {
    try {
      const savedPosts = JSON.parse(localStorage.getItem('posts')) || [];
      if (savedPosts[index]) {
        setLikes(savedPosts[index].likes || 0);
        setComments(savedPosts[index].comments || []);
      }
    } catch (err) {
      setError('Failed to load post data');
      console.error(err);
    }
  }, [index]);

  const handleLike = () => {
    try {
      const allPosts = JSON.parse(localStorage.getItem('posts')) || [];
      const newLikes = isLiked ? likes - 1 : likes + 1;
      
      if (allPosts[index]) {
        allPosts[index].likes = newLikes;
        localStorage.setItem('posts', JSON.stringify(allPosts));
        setLikes(newLikes);
        setIsLiked(!isLiked);
      }
    } catch (err) {
      setError('Failed to update likes');
      console.error(err);
    }
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const allPosts = JSON.parse(localStorage.getItem('posts')) || [];
      
      if (allPosts[index]) {
        const updatedPost = allPosts[index];
        updatedPost.comments = [...(updatedPost.comments || []), comment];
        
        localStorage.setItem('posts', JSON.stringify(allPosts));
        setComments(updatedPost.comments);
        setComment('');
      }
    } catch (err) {
      setError('Failed to add comment');
      console.error(err);
    }
  };

  if (error) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md mb-4 border border-red-100">
        <p className="text-red-500">{error}</p>
        <button 
          onClick={() => setError(null)}
          className="mt-2 text-sm text-blue-500 hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6 transition-all duration-200 hover:shadow-md">
      {/* Post Header */}
      <div className="p-4 flex items-center space-x-3 border-b border-gray-100">
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
          {post?.username?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{post?.username || 'Anonymous'}</h3>
          <p className="text-xs text-gray-500">Just now</p>
        </div>
      </div>

      {/* Post Content */}
      {post?.text && (
        <p className="px-5 py-3 text-gray-800 leading-relaxed">
          {post.text}
        </p>
      )}

      {/* Post Image */}
      {post?.image && (
        <div className="relative bg-gray-100">
          <img
            src={post.image}
            alt="Post content"
            className="w-full h-auto object-cover max-h-[80vh] sm:max-h-[70vh] md:max-h-[60vh] lg:max-h-[50vh]"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/500x300?text=Image+not+available';
            }}
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="px-4 py-3 flex items-center justify-between border-t border-b border-gray-100">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-1.5 transition-all duration-200 ${
            isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
          }`}
        >
          {isLiked ? (
            <HeartIconSolid className="h-6 w-6 fill-current" />
          ) : (
            <HeartIcon className="h-6 w-6" />
          )}
          <span className="text-sm font-medium">{likes}</span>
        </button>

        <button 
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-1.5 text-gray-500 hover:text-blue-500 transition-colors duration-200"
        >
          <ChatBubbleLeftIcon className="h-6 w-6" />
          <span className="text-sm font-medium">{comments.length}</span>
        </button>
      </div>

      {/* Comment Section */}
      {showComments && (
        <div className="px-4 py-3 bg-gray-50">
          {/* Comment Form */}
          <form onSubmit={handleComment} className="flex items-center space-x-2 mb-3">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-3 py-2 text-sm bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-md transition-all duration-200"
              disabled={!comment.trim()}
            >
              <PaperAirplaneIcon className="h-4 w-4" />
            </button>
          </form>

          {/* Comments List */}
          {comments.length > 0 && (
            <div className="space-y-3 mt-3 max-h-60 overflow-y-auto">
              {comments.map((c, i) => (
                <div key={i} className="flex space-x-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="bg-white px-3 py-2 rounded-xl shadow-xs">
                      <p className="text-sm font-medium text-gray-900">User {i+1}</p>
                      <p className="text-sm text-gray-700">{c}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

