import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

 useEffect(() => {
  fetch("https://backend-ityn.vercel.app/users", {  // <-- /users
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);
    setUsers(data); 
  })
  .catch(err => console.error(err));
}, []);

  return (
    <div>
      <h1>Frontend connection with backend is successful</h1>
       <ul>
        {users.map(user => (
          <li key={user._id}>{user.name} - {user.number}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

