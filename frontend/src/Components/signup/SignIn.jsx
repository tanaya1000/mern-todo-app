import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { authActions } from "../../store";
import { useDispatch } from "react-redux";

const SignIn = () => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios
      .post("http://localhost:5000/api/v1/signin", formData)
      .then((response) => {
        sessionStorage.setItem("id", response.data.others._id);
        // console.log(response.data.others._id);
        dispatch(authActions.login());
        navigate("/todo");
      });
  };

  return (
    <div
      style={{ width: "100%", height: "100vh" }}
      className="d-flex justify-content-center  align-items-center">
      <form style={{ width: "30%" }} onSubmit={handleSubmit}>
        <h1 className="mb-4">SignIn</h1>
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
          SignIn
        </button>
        <p className="mt-2">
          Don`t have an account ?
          <Link type="button" className="btn btn-success ms-2" to="/signup">
            SignUp
          </Link>{" "}
        </p>
      </form>
    </div>
  );
};

export default SignIn;
