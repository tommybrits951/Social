import { useContext } from "react";
import { Outlet, Navigate } from "react-router";
import SocialContext from "../context/SocialContext";
import TopNav from "../components/TopNav";
import { profileClass } from "../components/classes";

export default function Private() {
  const { auth, checking } = useContext(SocialContext);

  if (checking) {
    return <p className={profileClass.message}>Loading...</p>;
  }

  if (!auth) {
    return <Navigate to="/public/login" />;
  }
  return (
    <>
      <TopNav />
      <Outlet />
    </>
  );
}
