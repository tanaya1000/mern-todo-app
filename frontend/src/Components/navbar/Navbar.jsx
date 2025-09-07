import "./Navbar.css";
import { MdOutlineMenuBook } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { authActions } from "../../store";

const Navbar = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.isLoggedIn);
  // console.log(isLoggedIn);

  const logout = () => {
    sessionStorage.clear("id");
    dispatch(authActions.logout());
  };
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container">
        <a className="navbar-brand text-danger" href="#">
          <b className="fs-4">
            TODO <MdOutlineMenuBook />
          </b>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item me-3">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link
                className="nav-link active "
                aria-current="page"
                to="/about">
                About Us
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link className="nav-link active " aria-current="page" to="/todo">
                Todo
              </Link>
            </li>
            {!isLoggedIn && (
              <>
                <li className="nav-item me-3">
                  <Link
                    className="nav-link active btn btn-primary"
                    aria-current="page"
                    to="/signup">
                    SignUp
                  </Link>
                </li>
                <li className="nav-item me-3">
                  <Link
                    className="nav-link active btn btn-primary"
                    aria-current="page"
                    to="/signin">
                    SignIn
                  </Link>
                </li>
              </>
            )}
            {isLoggedIn && (
              <>
                <li className="nav-item me-3" onClick={logout}>
                  <a
                    className="nav-link active btn btn-primary"
                    aria-current="page"
                    href="#">
                    Logout
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    <img
                      className="img"
                      src="https://static.vecteezy.com/system/resources/previews/018/742/015/original/minimal-profile-account-symbol-user-interface-theme-3d-icon-rendering-illustration-isolated-in-transparent-background-png.png"
                      alt="/"
                    />
                  </a>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
