// app/users/[username]/page.js

export default async function UserProfile({ params }) {
  // 1. We extract the dynamic 'username' from the URL
  const { username } = await params;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>User Profile</h1>
      <p style={{ fontSize: '1.2rem' }}>
        Welcome to the page for: <strong>@{username}</strong>
      </p>
      
      <div style={{ marginTop: '20px', color: '#666' }}>
        {/* In a real app, you'd use the 'username' to fetch data from a database */}
        <p>This content is dynamically generated based on the URL.</p>
      </div>
    </div>
  )
}