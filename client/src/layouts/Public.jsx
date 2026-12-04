import { useContext } from "react";
import SocialContext from "../context/SocialContext";
import { Outlet, Navigate } from "react-router";
import { profileClass } from "../components/classes";

export default function Public() {
  const { auth, checking } = useContext(SocialContext);

  if (checking) {
    return <p className={profileClass.message}>Loading...</p>;
  }

  if (auth) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
}
