import { useState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "../utils/axios";
import { formClass } from "../components/classes";
const initForm = {
  email: "",
  password: "",
  confirmPassword: "",
  firstName: "",
  lastName: "",
  bio: "",
  postal: "",
  gender: "prefer not to say",
  phone: "",
  dob: "",
};

export default function Register() {
  const [formData, setFormData] = useState(initForm);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function numChange(e) {
    const { name, value } = e.target;
    if (/^[0-9]*$/.test(value)) {
      setFormData({ ...formData, [name]: value });
    }
  }
  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (formData.password !== formData.confirmPassword) {
      setErr("Passwords do not match!");
      return;
    }
    setLoading(true);
    const pkg = new FormData();
    Object.keys(formData).forEach(function (key) {
      if (key !== "confirmPassword") pkg.append(key, formData[key]);
    });
    try {
      await axios.post("/users/register", pkg);
      navigate("/public/login");
    } catch (error) {
      setErr(error.response?.data?.message || "Problem registering");
      setLoading(false);
    }
  }

  return (
    <div className={formClass.container}>
      <h2 className={formClass.title}>Register</h2>
      <form onSubmit={submit} className={formClass.form} encType="multipart/form-data">
        <label className={formClass.label}>
          First name
          <br />
          <input
            className={formClass.input}
            name="firstName"
            maxLength={60}
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </label>
        <label className={formClass.label}>
          Last name
          <br />
          <input
            className={formClass.input}
            name="lastName"
            maxLength={60}
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </label>
        <label className={formClass.label}>
          Email
          <br />
          <input
            className={formClass.input}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </label>
        <label className={formClass.label}>
          Password
          <br />
          <input
            className={formClass.input}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />
        </label>
        <label className={formClass.label}>
          Confirm Password
          <br />
          <input
            className={formClass.input}
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </label>
        <label className={formClass.label}>
          Postal code
          <br />
          <input
            className={formClass.input}
            name="postal"
            minLength={5}
            maxLength={5}
            value={formData.postal}
            onChange={numChange}
            required
          />
        </label>
        <label className={formClass.label}>
          Date of birth
          <br />
          <input
            className={formClass.input}
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label className={formClass.label}>
          Gender
          <br />
          <select
            className={formClass.input}
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option>prefer not to say</option>
            <option>male</option>
            <option>female</option>
          </select>
        </label>
        <br />
        <label className={formClass.label}>
          Phone
          <br />
          <input
            className={formClass.input}
            type="text"
            name="phone"
            minLength={10}
            maxLength={13}
            value={formData.phone}
            onChange={numChange}
          />
        </label>
        <br />
        <label className={formClass.label}>
          Bio (optional)
          <textarea
            className={formClass.textarea}
            maxLength={300}
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
          />
        </label>

        {err && (
          <p role="alert" className={formClass.label}>
            {err}
          </p>
        )}

        <div className={formClass.btnCont}>
          <Link className={formClass.link} to={"/public/login"}>
            Already registered? Sign In.
          </Link>

          <button type="submit" disabled={loading} className={formClass.btn}>
            {loading ? "Registering..." : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
}
