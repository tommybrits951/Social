import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { format } from "date-fns";
import axios, { authorized } from "../utils/axios";
import SocialContext from "../context/SocialContext";
import { profileClass } from "../components/classes";
import maleIcon from "../assets/man-face.png";
import femaleIcon from "../assets/user-female.png";
import defaultIcon from "../assets/user.png";
import EditLink from "../components/EditLink";

function avatarFor(person) {
  if (person?.profilePhoto) {
    return new URL(person.profilePhoto, axios.defaults.baseURL).href;
  }
  if (person?.gender === "male") return maleIcon;
  if (person?.gender === "female") return femaleIcon;
  return defaultIcon;
}

function FriendList({ friends }) {
  if (!friends) return <p className={profileClass.muted}>Friends are private.</p>;
  if (friends.length === 0) return <p className={profileClass.muted}>No friends yet.</p>;

  return (
    <div className={profileClass.friendGrid}>
      {friends.map(function ({ user: friend }) {
        return (
          <Link key={friend._id} to={`/profile/${friend._id}`} className={profileClass.friend}>
            <img src={avatarFor(friend)} alt="" className={profileClass.friendImg} />
            <span className={profileClass.friendName}>
              {friend.firstName} {friend.lastName}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function Profile() {
  const { id } = useParams();
  const { auth, user } = useContext(SocialContext);
  const [result, setResult] = useState({ id: null, profile: null, error: "" });

  useEffect(
    function () {
      let ignore = false;

      async function loadProfile() {
        try {
          const res = await axios.get(`/users/${id}`, authorized(auth));
          if (!ignore) setResult({ id, profile: res.data, error: "" });
        } catch (err) {
          const message = err.response?.data?.message || "Could not load profile";
          if (!ignore) setResult({ id, profile: null, error: message });
        }
      }

      loadProfile();
      return function () {
        ignore = true;
      };
    },
    [id, auth],
  );

  const loading = result.id !== id;
  const { profile, error } = result;

  if (loading) return <p className={profileClass.message}>Loading...</p>;
  if (error) return <p className={profileClass.message}>{error}</p>;

  const isOwn = user?._id === profile._id;
  const coverStyle = profile.coverPhoto
    ? { backgroundImage: `url(${profile.coverPhoto})` }
    : undefined;

  return (
    <div className={profileClass.page}>
      <div className={profileClass.cover} style={coverStyle} />

      <div className={profileClass.header}>
        <div className={profileClass.avatarWrap}>
          <img src={avatarFor(profile)} alt={profile.fullName} className={profileClass.avatar} />
          {isOwn && <EditLink endpoint="/upload/profile" />}
        </div>
        <div className={profileClass.heading}>
          <h1 className={profileClass.name}>{profile.fullName}</h1>
          {profile.friendCount != null && (
            <p className={profileClass.sub}>
              {profile.friendCount} {profile.friendCount === 1 ? "friend" : "friends"}
            </p>
          )}
        </div>
        {isOwn && <span className={profileClass.ownTag}>This is you</span>}
      </div>

      <div className={profileClass.body}>
        <section className={profileClass.card}>
          <h2 className={profileClass.cardTitle}>About</h2>
          <p className={profileClass.bio}>{profile.bio || "No bio yet."}</p>
          <ul className={profileClass.details}>
            {profile.age != null && <li>Age: {profile.age}</li>}
            {profile.gender && profile.gender !== "prefer not to say" && (
              <li className={profileClass.capitalize}>Gender: {profile.gender}</li>
            )}
            {profile.createdAt && (
              <li>Joined {format(new Date(profile.createdAt), "MMMM yyyy")}</li>
            )}
          </ul>
        </section>

        <section className={profileClass.wideCard}>
          <h2 className={profileClass.cardTitle}>Friends</h2>
          <FriendList friends={profile.friends} />
        </section>
      </div>
    </div>
  );
}
