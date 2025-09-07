import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios
      .post("http://localhost:5000/api/v1/signup", formData)
      .then((response) => {
        if (response.data.message === "User Already Exists") {
          alert(response.data.message);
        } else {
          alert(response.data.message);
          setFormData({ email: "", username: "", password: "" });
          navigate("/signin");
        }
      });
  };
  return (
    <div
      style={{ width: "100%", height: "100vh" }}
      className="d-flex justify-content-center  align-items-center">
      <form style={{ width: "30%" }} onSubmit={handleSubmit}>
        <h1 className="mb-4">SignUp</h1>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            value={formData.email}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">UserName</label>
          <input
            type="text"
            name="username"
            onChange={handleChange}
            value={formData.username}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            value={formData.password}
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          SignUp
        </button>
        <p className="mt-2">
          Already have an account?
          <Link type="button" className="btn btn-success ms-2" to="/signin">
            LogIn
          </Link>{" "}
        </p>
      </form>
    </div>
  );
};

export default Signup;
