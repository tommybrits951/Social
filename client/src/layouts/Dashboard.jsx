import { useContext } from "react";
import { Link } from "react-router";
import SocialContext from "../context/SocialContext";
import { dashboardClass } from "../components/classes";

export default function Dashboard() {
  const { user } = useContext(SocialContext);

  return (
    <div className={dashboardClass.page}>
      <div className={dashboardClass.card}>
        <h1 className={dashboardClass.title}>Welcome {user?.firstName}</h1>
        {user && (
          <Link className={dashboardClass.link} to={`/profile/${user._id}`}>
            View your profile
          </Link>
        )}
        <Link className={dashboardClass.link} to="/upload">
          Upload a photo
        </Link>
      </div>
    </div>
  );
}
