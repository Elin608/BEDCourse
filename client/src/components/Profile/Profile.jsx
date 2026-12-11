import { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("http://localhost:5001/profile", {
          withCredentials: true,
        });
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);
  if (loading) return (
    <div style={{
      textAlign: "center"
    }}>
      <div style={{
        width:80,
        height:80,
        backgroundColor:"#e5e7eb",
        borderRadius: "50%",
        margin:"15px auto"
      }}/>

      <div style={{
        width: 110,
        height: 10,
        backgroundColor: "#e5e7eb",
        margin: "10px auto"
      }} />
      <p>Loading your awesomeness...</p>
    
    </div>
  );
  if (!user) return <p>Not logged in.</p>;
  return (
    <div>
      <h2>Hello {user.given_name || user.name}</h2>
      <p>{user.email}</p>
      {user.picture && (
        <img
          src={user.picture}
          alt={user.name}
          style={{ width: 80, borderRadius: "50%" }}
        />
      )}

      <a href="http://localhost:5001/logout">
        <button>Log Out</button>
      </a>
    </div>
  );
};

export default Profile;
