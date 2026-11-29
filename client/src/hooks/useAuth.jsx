import { useState, useEffect } from "react";
import axios from "../utils/axios";
export default function useAuth() {
  const [auth, setAuth] = useState(null);
  const [user, setUser] = useState("offline");

  useEffect(() => {
    (user === "offline" &&
      auth === null &&
      axios.get("/users/refresh").then((res) => {
        
        setAuth(res.data.accessToken);
        setUser(res.data.user);
      }))
  }, [auth, setAuth, setUser, user]);

  return { auth, setAuth, user, setUser };
}
