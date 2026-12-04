import { useContext } from "react";
import SocialContext from "../context/SocialContext";
import { Link } from "react-router";
import { navClass } from "./classes";
import profileIcon from "../assets/user-profile.png";
import uploadIcon from "../assets/attachment.png";

export default function TopNav() {
  const { user } = useContext(SocialContext);

  return (
    <header className={navClass.topNav}>
      {user && (
        <Link className={navClass.link} to={`/profile/${user._id}`}>
          <img src={profileIcon} alt="Your profile" className={navClass.icon} />
        </Link>
      )}
      <Link className={navClass.link} to="/upload">
        <img src={uploadIcon} alt="Upload a photo" className={navClass.icon} />
      </Link>
    </header>
  );
}
