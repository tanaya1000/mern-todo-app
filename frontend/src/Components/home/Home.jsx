import "./home.css";

const Home = () => {
  return (
    <div className="home d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center flex-column">
        <h1>
          Organize your <br /> work and life , finally.
        </h1>
        {/* <p>
          Become focused , organized, and calm with <br />
          todo app. The World`s #1 task manager app.
        </p> */}
        <button className="btn btn-danger mt-2">Make Todo List</button>
      </div>
    </div>
  );
};

export default Home;
