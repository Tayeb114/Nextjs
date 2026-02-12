// src/app/posts/page.js

export default async function PostsPage() {
  // 1. Fetching data directly inside the component
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  
  // 2. Check if the request worked
  if (!response.ok) {
    return <div>Failed to load posts</div>;
  }

  const posts = await response.json();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Fresh Posts</h1>
      
      {/* 3. Mapping through the first 10 posts */}
      <div className="space-y-4">
        {posts.slice(0, 10).map((post) => (
          <div key={post.id} className="p-4 border rounded shadow-sm hover:bg-gray-50">
            <h2 className="text-xl font-semibold capitalize">{post.title}</h2>
            <p className="text-gray-600">{post.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}