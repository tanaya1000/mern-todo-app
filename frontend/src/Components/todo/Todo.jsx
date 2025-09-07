import { useEffect, useState } from "react";
import TodoCards from "./TodoCards";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useCallback } from "react";
let id = sessionStorage.getItem("id");
// eslint-disable-next-line no-unused-vars

const Todo = () => {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });

  const [list, setList] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (formData.title === "" && formData.body === "") {
      toast.error("Title and body should not be empty");
    } else {
      if (id) {
        await axios
          .post("http://localhost:5000/api/v2/addTask", {
            title: formData.title,
            body: formData.body,
            id: id,
          })
          .then((response) => {
            console.log(response);
          });
        setFormData({ title: "", body: "" });
        toast.success("Your Task Is Added");
      } else {
        console.log(formData);
        setList([...list, formData]);
        setFormData({ title: "", body: "" });
        toast.success("Your Task Is Added");
        toast.error("Your Task Is Not Saved ! Please SignUp");
      }
    }
  });

  const handleDelete = async (cardid) => {
    // console.log(id);
    if (id) {
      await axios
        .delete(`http://localhost:5000/api/v2/deleteTask/${cardid}`, {
          data: { id: id },
        })
        .then(() => {
          toast.success("Your Task Is Deleted");
        });
    } else {
      toast.error("Please Signup first");
    }
    // list.splice(id, "1");
    // setList([...list]);
  };

  useEffect(() => {
    if (id) {
      const fetch = async () => {
        await axios
          .get(`http://localhost:5000/api/v2/getTasks/${id}`)
          .then((response) => {
            setList(response.data.list);
          });
      };
      fetch();
    }
  }, [handleSubmit]);
  return (
    <div style={{ width: "100%", minHeight: "100vh", maxHeight: "auto" }}>
      <ToastContainer />
      <div className="d-flex justify-content-center align-items-center">
        <form
          style={{ width: "30%" }}
          className="shadow-lg p-3 mb-5 mt-5 bg-body-tertiary rounded"
          onSubmit={handleSubmit}>
          <h1 className="mb-4">Add Task</h1>
          <div className="mb-3">
            <input
              type="text"
              placeholder="TITLE"
              className="form-control"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <textarea
              type="text"
              placeholder="BODY"
              className="form-control"
              name="body"
              value={formData.body}
              onChange={handleChange}
              style={{ height: "100%" }}
            />
          </div>

          <div className="justify-content-end d-flex">
            <button type="submit" className="btn btn-primary">
              Add
            </button>
          </div>
        </form>
      </div>
      <div className="mt-4">
        <div className="container-fluid">
          <div className="row">
            {list &&
              list.map((item, index) => (
                <>
                  <div className="col-lg-3 mx-5 my-2" key={index}>
                    <TodoCards
                      title={item.title}
                      body={item.body}
                      id={item._id}
                      handleDelete={handleDelete}
                    />
                  </div>
                </>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
