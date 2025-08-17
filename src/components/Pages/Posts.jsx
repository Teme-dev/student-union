import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Heart,
  MessageCircle,
  Share2,
  Plus,
  Edit,
  Trash2,
  Eye,
  Users,
  Filter,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { apiService } from "../../services/api";
import toast from "react-hot-toast";

export function Posts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [registeredEvents, setRegisteredEvents] = useState(new Set());
  const [newComment, setNewComment] = useState("");

  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    type: "News",
    category: "General",
    image: "",
    location: "",
    time: "",
    eventDate: "",
    important: false,
    expiryDate: "",
    targetAudience: "all",
    tags: [],
  });

  const postTypes = ["News", "Event", "Announcement"];
  const postCategories = ["General", "Campus", "Academic", "Sports", "Research", "Cultural"];

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await apiService.getPosts();
      setPosts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
      toast.error("Failed to load posts");
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || post.type === typeFilter;
    const matchesCategory = categoryFilter === "all" || post.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  });

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) {
      toast.error("Please fill all required fields");
      return;
    }
    if (!user?.isAdmin && user?.role !== "admin") {
      toast.error("Only admins can create posts");
      return;
    }

    try {
      const postData = {
        ...newPost,
        date: new Date().toISOString(),
        tags: newPost.tags.filter(tag => tag.trim() !== ""),
        status: "published",
      };

      // Add event-specific fields
      if (newPost.type === "Event" && newPost.eventDate) {
        postData.eventDate = new Date(newPost.eventDate).toISOString();
      }

      // Add announcement-specific fields
      if (newPost.type === "Announcement" && newPost.expiryDate) {
        postData.expiryDate = new Date(newPost.expiryDate).toISOString();
      }

      await apiService.createPost(postData);
      await fetchPosts();
      toast.success("Post created successfully!");
      
      setNewPost({
        title: "",
        content: "",
        type: "News",
        category: "General",
        image: "",
        location: "",
        time: "",
        eventDate: "",
        important: false,
        expiryDate: "",
        targetAudience: "all",
        tags: [],
      });
      setShowNewPostForm(false);
    } catch (error) {
      console.error("Failed to create post:", error);
      toast.error(error.message || "Failed to create post");
    }
  };

  const handleDeletePost = async (postId) => {
    if (!user?.isAdmin && user?.role !== "admin") {
      toast.error("Only admins can delete posts");
      return;
    }
    
    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await apiService.deletePost(postId);
      await fetchPosts();
      toast.success("Post deleted successfully!");
    } catch (error) {
      console.error("Failed to delete post:", error);
      toast.error(error.message || "Failed to delete post");
    }
  };

  const handleLikePost = async (postId) => {
    if (!user) {
      toast.error("Please login to like posts");
      return;
    }

    try {
      await apiService.likePost(postId);
      
      // Update local state
      if (likedPosts.has(postId)) {
        setLikedPosts(new Set([...likedPosts].filter(id => id !== postId)));
      } else {
        setLikedPosts(new Set([...likedPosts, postId]));
      }
      
      await fetchPosts(); // Refresh to get updated like count
    } catch (error) {
      console.error("Failed to like post:", error);
      toast.error("Failed to like post");
    }
  };

  const handleAddComment = async (postId) => {
    if (!user) {
      toast.error("Please login to comment");
      return;
    }
    
    if (!newComment.trim()) {
      toast.error("Please enter a comment");
      return;
    }

    try {
      await apiService.addPostComment(postId, { content: newComment });
      setNewComment("");
      await fetchPosts(); // Refresh to show new comment
      toast.success("Comment added successfully!");
    } catch (error) {
      console.error("Failed to add comment:", error);
      toast.error("Failed to add comment");
    }
  };

  const handleRegisterForEvent = async (postId) => {
    if (!user) {
      toast.error("Please login to register for events");
      return;
    }

    try {
      await apiService.registerForEvent(postId);
      setRegisteredEvents(new Set([...registeredEvents, postId]));
      await fetchPosts(); // Refresh to get updated attendee count
      toast.success("Successfully registered for event!");
    } catch (error) {
      console.error("Failed to register for event:", error);
      toast.error(error.message || "Failed to register for event");
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Latest Posts & News
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto">
              Stay updated with the latest news, events, and announcements from Debre Berhan University
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Controls */}
        {user?.isAdmin && (
          <div className="mb-8 bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Admin Controls</h2>
              <button
                onClick={() => setShowNewPostForm(!showNewPostForm)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Create New Post
              </button>
            </div>

            {showNewPostForm && (
              <form onSubmit={handleCreatePost} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Post Title"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <select
                    value={newPost.type}
                    onChange={(e) => setNewPost({ ...newPost, type: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    {postTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    {postCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <input
                    type="url"
                    placeholder="Image URL (optional)"
                    value={newPost.image}
                    onChange={(e) => setNewPost({ ...newPost, image: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <textarea
                  placeholder="Post Content"
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="4"
                  required
                />

                {/* Event-specific fields */}
                {newPost.type === "Event" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Location"
                      value={newPost.location}
                      onChange={(e) => setNewPost({ ...newPost, location: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="time"
                      placeholder="Time"
                      value={newPost.time}
                      onChange={(e) => setNewPost({ ...newPost, time: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="date"
                      placeholder="Event Date"
                      value={newPost.eventDate}
                      onChange={(e) => setNewPost({ ...newPost, eventDate: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                {/* Announcement-specific fields */}
                {newPost.type === "Announcement" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="important"
                        checked={newPost.important}
                        onChange={(e) => setNewPost({ ...newPost, important: e.target.checked })}
                        className="mr-2"
                      />
                      <label htmlFor="important" className="text-sm font-medium text-gray-700">
                        Mark as Important
                      </label>
                    </div>
                    <input
                      type="date"
                      placeholder="Expiry Date"
                      value={newPost.expiryDate}
                      onChange={(e) => setNewPost({ ...newPost, expiryDate: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Tags (comma-separated)"
                  value={newPost.tags.join(", ")}
                  onChange={(e) => setNewPost({ ...newPost, tags: e.target.value.split(",").map(tag => tag.trim()) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Create Post
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewPostForm(false)}
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex gap-4 items-center">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2">
                <option value="all">All Types</option>
                {postTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2">
                <option value="all">All Categories</option>
                {postCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Posts List */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading posts...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id || post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                
                {/* Post Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        post.type === "Event" ? "bg-green-100 text-green-800" :
                        post.type === "Announcement" ? "bg-red-100 text-red-800" :
                        "bg-blue-100 text-blue-800"
                      }`}>
                        {post.type}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {post.category}
                      </span>
                      {post.important && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Important
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        <span>{post.author?.name || "Admin"}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{formatDate(post.date || post.createdAt)}</span>
                      </div>
                      {post.views && (
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          <span>{post.views} views</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {user?.isAdmin && (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleDeletePost(post.id || post._id)}
                        className="text-red-600 hover:text-red-700 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Post Image */}
                {post.image && (
                  <div className="mb-4">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Post Content */}
                <div className="mb-4">
                  <p className="text-gray-700 leading-relaxed">{post.content}</p>
                </div>

                {/* Event Details */}
                {post.type === "Event" && (
                  <div className="mb-4 p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Event Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      {post.location && (
                        <div className="flex items-center text-green-700">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{post.location}</span>
                        </div>
                      )}
                      {post.time && (
                        <div className="flex items-center text-green-700">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{post.time}</span>
                        </div>
                      )}
                      {post.eventDate && (
                        <div className="flex items-center text-green-700">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{formatDate(post.eventDate)}</span>
                        </div>
                      )}
                    </div>
                    {post.attendees && (
                      <div className="mt-2 flex items-center text-green-700">
                        <Users className="w-4 h-4 mr-2" />
                        <span>{post.attendees.length} registered</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleLikePost(post.id || post._id)}
                      className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors ${
                        likedPosts.has(post.id || post._id)
                          ? "bg-red-100 text-red-600"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}>
                      <Heart className={`w-4 h-4 ${likedPosts.has(post.id || post._id) ? "fill-current" : ""}`} />
                      <span>{post.likes?.length || 0}</span>
                    </button>
                    
                    <button
                      onClick={() => setSelectedPost(selectedPost === (post.id || post._id) ? null : (post.id || post._id))}
                      className="flex items-center space-x-1 text-gray-600 hover:bg-gray-100 px-3 py-1 rounded-lg transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments?.length || 0}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-gray-600 hover:bg-gray-100 px-3 py-1 rounded-lg transition-colors">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>

                  {post.type === "Event" && (
                    <button
                      onClick={() => handleRegisterForEvent(post.id || post._id)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        registeredEvents.has(post.id || post._id)
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                      disabled={registeredEvents.has(post.id || post._id)}>
                      {registeredEvents.has(post.id || post._id) ? "Registered" : "Register"}
                    </button>
                  )}
                </div>

                {/* Comments Section */}
                {selectedPost === (post.id || post._id) && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Comments</h4>
                    
                    {/* Add Comment */}
                    {user && (
                      <div className="mb-4">
                        <div className="flex space-x-3">
                          <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Add a comment..."
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          />
                          <button
                            onClick={() => handleAddComment(post.id || post._id)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            Post
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Comments List */}
                    <div className="space-y-3">
                      {post.comments && post.comments.length > 0 ? (
                        post.comments.map((comment, commentIndex) => (
                          <div key={commentIndex} className="bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-gray-900">
                                {comment.user?.name || "Anonymous"}
                              </span>
                              <span className="text-xs text-gray-500">
                                {formatDate(comment.createdAt)}
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm">{comment.content}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">No comments yet. Be the first to comment!</p>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setTypeFilter("all");
                setCategoryFilter("all");
              }}
              className="text-blue-600 hover:text-blue-700 font-medium">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}