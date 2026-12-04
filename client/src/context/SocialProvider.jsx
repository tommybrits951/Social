import SocialContext from "./SocialContext";
import useAuth from "../hooks/useAuth";

export default function SocialProvider({ children }) {
  const { auth, user, setAuth, setUser } = useAuth();
  console.log(user)
  return (
    <SocialContext.Provider value={{ auth, setAuth, user, setUser }}>
      {children}
    </SocialContext.Provider>
  );
}
