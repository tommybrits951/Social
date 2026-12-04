import { useState, useContext } from "react";
import { Link } from "react-router";
import axios from "../utils/axios";
import SocialContext from "../context/SocialContext";
import { formClass } from "../components/classes";

const initForm = {
  email: "",
  password: "",
};

export default function Login() {
  const [formData, setFormData] = useState(initForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { setAuth, setUser } = useContext(SocialContext);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const pkg = new FormData();
    pkg.append("email", formData.email);
    pkg.append("password", formData.password);
    try {
      const res = await axios.post("/users/login", pkg);
      setUser(res.data.user);
      setAuth(res.data.accessToken);
    } catch (err) {
      setError(err.response?.data?.message || "Problem logging in");
      setSubmitting(false);
    }
  }

  return (
    <div className={formClass.container}>
      <h2 className={formClass.title}>Sign In</h2>
      <form onSubmit={submit} className={formClass.form} encType="multipart/form-data">
        <label className={formClass.label}>
          Email
          <br />
          <input
            className={formClass.input}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@joe.com"
            required
          />
        </label>
        <br />
        <label className={formClass.label}>
          Password
          <br />
          <input
            className={formClass.input}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="*****"
            required
          />
        </label>
        <br />
        {error && (
          <p role="alert" className={formClass.label}>
            {error}
          </p>
        )}
        <div className={formClass.btnCont}>
          <Link className={formClass.link} to={"/public/register"}>
            New user? Sign up here.
          </Link>
          <button disabled={submitting} className={formClass.btn}>
            {submitting ? "Signing in..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
