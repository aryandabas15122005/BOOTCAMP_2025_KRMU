import React, { useState, useEffect } from 'react';

function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const mockData = [
          // Added the new blog post here
          { id: '0', title: 'Hello everyone, myself Aryan Dabas', content: 'I am pursuing BCA from KRMU.' },
          { id: '1', title: 'My First Blog Post', content: 'This is the content of my very first blog post. It covers exciting new topics!' },
          { id: '2', title: 'Adventures in React', content: 'Learning React has been an amazing journey. Hooks make life so much easier!' },
          { id: '3', title: 'Full Stack Development Tips', content: 'Always start with a clear plan and break down complex problems into smaller, manageable pieces.' },
        ];
        await new Promise(resolve => setTimeout(resolve, 500));
        setPosts(mockData);
      } catch (err) {
        setError('Failed to fetch posts. Please try again.');
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPost(prevPost => ({ ...prevPost, [name]: value }));
  };

  const handleSubmitPost = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) {
      setError('Title and content cannot be empty.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const createdPost = { ...newPost, id: String(posts.length + 1) };
      await new Promise(resolve => setTimeout(resolve, 300));

      setPosts(prevPosts => [createdPost, ...prevPosts]);
      setNewPost({ title: '', content: '' });
    } catch (err) {
      setError('Failed to create post. Please try again.');
      console.error('Error creating post:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans flex flex-col items-center">
      <header className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8 text-center">
        {/* Changed the blog title here */}
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Aryan's Blogger</h1>
        <p className="text-gray-600">A MERN stack replica</p>
      </header>

      <main className="w-full max-w-3xl">
        <section className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Create New Post</h2>
          <form onSubmit={handleSubmitPost} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={newPost.title}
                onChange={handleInputChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter post title"
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-gray-700 text-sm font-bold mb-2">Content</label>
              <textarea
                id="content"
                name="content"
                value={newPost.content}
                onChange={handleInputChange}
                rows="5"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your blog content here..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Add Post'}
            </button>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </form>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Posts</h2>
          {loading && <p className="text-center text-gray-600">Loading posts...</p>}
          {!loading && posts.length === 0 && <p className="text-center text-gray-600">No posts yet. Be the first to create one!</p>}
          <div className="space-y-6">
            {posts.map(post => (
              <div key={post.id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-gray-700 leading-relaxed">{post.content}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
