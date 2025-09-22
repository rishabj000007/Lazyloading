// App.js
import React, { useState, useEffect } from 'react';

function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Take the first user from results
        setUser(data.results[0]);
      } catch (err) {
        setError(err.message);
      }
    }

    fetchUser();
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  const { title, first, last } = user.name;
  const { email } = user;

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h2>Random User</h2>
      <p>
        <strong>Name:</strong> {title} {first} {last}
      </p>
      <p>
        <strong>Email:</strong> {email}
      </p>
    </div>
  );
}

export default App;
