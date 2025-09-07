import { MdDelete } from "react-icons/md";

// eslint-disable-next-line react/prop-types
const TodoCards = ({ title, body, id, handleDelete }) => {
  return (
    <>
      <div className="card shadow-lg p-3 mb-5 bg-body-tertiary rounded">
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{body}</p>
          <div className="d-flex justify-content-between ">
            {/* <div style={{ color: "darkgreen", cursor: "pointer" }}>
              <Link
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
                onClick={() => {
                  handleUpdate(updateId);
                }}>
                {" "}
                <FaRegEdit size={20} />
              </Link>
            </div> */}
            <div style={{ color: "red", cursor: "pointer" }}>
              <MdDelete
                size={20}
                onClick={() => {
                  handleDelete(id);
                }}
              />
            </div>
          </div>
        </div>
      </div>
      {/* <div
        className="modal fade"
        id="exampleModal"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Update Task
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"></button>
            </div>
            <div className="modal-body justify-content-center d-flex">
              <form
                style={{ width: "80%" }}
                className="shadow-lg p-3 mb-5 mt-5 bg-body-tertiary rounded ">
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
                    style={{ height: "100%" }}
                    value={formData.body}
                    onChange={handleChange}
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <Link
                to="/todo"
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal">
                Close
              </Link>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmit}>
                Update
              </button>
            </div>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default TodoCards;
