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
  dob: "2013-01-01", // <input className={formClass.input} type="date"> needs a YYYY-MM-DD string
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
    const {name, value} = e.target;
    const reg = /[0-9]/i
    if (value.match(reg)) {
      setFormData({...formData, [name]: value})
    } else {
      setFormData((prev))
    }
  }
  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    if (formData.password !== formData.confirmPassword) {
      return setErr("Passwords do not match!");
    } else {
      const pkg = new FormData();
      Object.keys(formData).map(
        (key) => key !== "confirmPassword" && pkg.append(key, formData[key]),
      );
      axios
        .post("/users/register", pkg)
        .then((res) => {
          console.log(res.data);

          navigate("/public/login");
        })
        .catch((err) => console.log(err));
    }
  }

  return (
    <div className={formClass.container}>
      <h2 className={formClass.title}>Register</h2>
      <form
        onSubmit={submit}
        className={formClass.form}
        encType="multipart/form-data"
      >
        <label className={formClass.label}>
          First name
          <br />
          <input
            className={formClass.input}
            name="firstName"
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
            value={formData.phone}
            onChange={numChange}
          />
        </label>
        <br />
        <label className={formClass.label}>
          Bio (optional)
          <textarea
            className="text-black w-7/8 text-sm bg-white p-1"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
          />
        </label>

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
