import SocialContext from "./SocialContext";
import useAuth from "../hooks/useAuth";

export default function SocialProvider({ children }) {
  const { auth, user, setAuth, setUser, checking } = useAuth();

  return (
    <SocialContext.Provider value={{ auth, setAuth, user, setUser, checking }}>
      {children}
    </SocialContext.Provider>
  );
}
