import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../Api";

function Dashboard() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rating: ""
  });
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const handleLogout = async () => {
    await Api.get("/user/logout");
    navigate("/login");
  };

  const fetchBlogs = async () => {
    const res = await Api.get("/blog/getBlog");
    setBlogs(res.data.data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("rating", formData.rating);
    if (image) data.append("images", image);

    if (editId) {
      await Api.put(`/blog/updateBlog/${editId}`, data);
    } else {
      await Api.post("/blog/createBlog", data);
    }

    setFormData({ title: "", description: "", rating: "" });
    setImage(null);
    setEditId(null);
    fetchBlogs();
  };

  const handleDelete = async (id) => {
    await Api.delete(`/blog/deleteBlog/${id}`);
    setBlogs(blogs.filter((blog) => blog._id !== id));
  };

  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      description: blog.description,
      rating: blog.rating
    });
    setEditId(blog._id);
  };

  return (
    <div className="vh-100 bg-light">
      <nav className="navbar navbar-dark bg-dark shadow">
        <div className="container">
          <span className="navbar-brand fw-bold">Dashboard</span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">

        <div className="card p-4 shadow-sm mb-5">
          <h5 className="mb-3">{editId ? "Update Blog" : "Create Blog"}</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <textarea
                className="form-control"
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                name="rating"
                placeholder="Rating"
                value={formData.rating}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="file"
                className="form-control"
                onChange={handleImageChange}
              />
            </div>

            <button className="btn btn-primary w-100">
              {editId ? "Update" : "Create"}
            </button>
          </form>
        </div>

        <div className="row">
          {blogs.map((blog) => (
            <div className="col-md-4 mb-4" key={blog._id}>
              <div className="card shadow-sm h-100">
                {blog.images?.length > 0 && (
                  <img
                    src={`http://localhost:8000/${blog.images[0]}`}
                    className="card-img-top"
                    alt="blog"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="card-text text-muted">{blog.description}</p>
                  <p className="fw-bold">⭐ {blog.rating}</p>

                  <div className="mt-auto d-flex gap-2">
                    <button
                      className="btn btn-warning w-50"
                      onClick={() => handleEdit(blog)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger w-50"
                      onClick={() => handleDelete(blog._id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
