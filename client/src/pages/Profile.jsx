import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { format } from "date-fns";
import axios from "../utils/axios";
import SocialContext from "../context/SocialContext";
import { profileClass } from "../components/classes";
import maleIcon from "../assets/man-face.png";
import femaleIcon from "../assets/user-female.png";
import defaultIcon from "../assets/user.png";
import EditLink from '../components/EditLink'


function avatarFor(person) {
  if (person?.profilePhoto) return person.profilePhoto;
  if (person?.gender === "male") return maleIcon;
  if (person?.gender === "female") return femaleIcon;
  return defaultIcon;
}

export default function Profile() {
  const { id } = useParams();
  const { auth, user } = useContext(SocialContext);
  // result is tagged with the id it belongs to, so a stale result reads as "loading"
  const [result, setResult] = useState({ id: null, profile: null, error: "" });w

  useEffect(() => {
    let ignore = false;
    axios
      .get(`/users/${id}`, { headers: { Authorization: `Bearer ${auth}` } })
      .then((res) => !ignore && setResult({ id, profile: res.data, error: "" })) 
      .catch(
        (err) =>
          !ignore &&
          setResult({ id, profile: null, error: err.response?.data?.message || "Could not load profile" }),
      );
    return () => {
      ignore = true;
    };
  }, [id, auth]);

  const loading = result.id !== id;
  const { profile, error } = result;

  if (loading) return <p className={profileClass.message}>Loading...</p>;
  if (error) return <p className={profileClass.message}>{error}</p>;

  const isOwn = user?._id === profile._id;
  const friends = (profile.friends || []).filter((f) => f.user);

  return (
    <div className={profileClass.page}>
      <div
        className={profileClass.cover}
        style={profile.coverPhoto ? { backgroundImage: `url(${profile.coverPhoto})` } : undefined}
      />

      <div className={profileClass.header}>
        <div className="relative">

        <img src={avatarFor(profile)} alt={profile.fullName} className={profileClass.avatar} />
        <EditLink endpoint={"upload/profile"} />
        </div>
        <div className="flex-1">
          <h1 className={profileClass.name}>{profile.fullName}</h1>
          <p className={profileClass.sub}>
            {profile.friendCount} {profile.friendCount === 1 ? "friend" : "friends"}
          </p>
        </div>
        {isOwn && <span className="text-sm text-lime-600 font-semibold">This is you</span>}
      </div>

      <div className={profileClass.body}>
        <section className={profileClass.card}>
          <h2 className={profileClass.cardTitle}>About</h2>
          <p className="text-gray-700 mb-3">{profile.bio || "No bio yet."}</p>
          <ul className="text-gray-600 space-y-1">
            {profile.age != null && <li>Age: {profile.age}</li>}
            {profile.gender && profile.gender !== "prefer not to say" && (
              <li className="capitalize">Gender: {profile.gender}</li>
            )}
            {profile.createdAt && <li>Joined {format(new Date(profile.createdAt), "MMMM yyyy")}</li>}
          </ul>
        </section>

        <section className={`${profileClass.card} md:col-span-2`}>
          <h2 className={profileClass.cardTitle}>Friends</h2>
          {friends.length === 0 ? (
            <p className="text-gray-500">No friends yet.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {friends.map(({ user: f }) => (
                <Link key={f._id} to={`/profile/${f._id}`} className={profileClass.friend}>
                  <img src={avatarFor(f)} alt="" className={profileClass.friendImg} />
                  <span className="text-gray-700 truncate">
                    {f.firstName} {f.lastName}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
