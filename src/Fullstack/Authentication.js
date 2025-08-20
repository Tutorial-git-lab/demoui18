import { useState } from "react";
import {
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaPlus,
  FaGoogle,
  FaFacebook,
} from "react-icons/fa";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Authentication() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState("Home");

  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com" },
  ]);

  const [orders, setOrders] = useState([
    { id: 101, product: "Laptop", quantity: 2, price: "$2000" },
    { id: 102, product: "Phone", quantity: 5, price: "$2500" },
    { id: 103, product: "Headphones", quantity: 10, price: "$500" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("token", "dummy-token");
    setIsLoggedIn(true);
    setShowLogin(false);
    setEmail("");
    setPassword("");
    setActivePage("Users");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setActivePage("Home");
  };

  const handleSearch = (e) => setSearchTerm(e.target.value);

  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleSave = () => {
    if (modalType === "add") {
      if (activePage === "Users")
        setUsers([...users, { ...selectedItem, id: users.length + 1 }]);
      else if (activePage === "Orders")
        setOrders([...orders, { ...selectedItem, id: orders.length + 101 }]);
    } else if (modalType === "edit") {
      if (activePage === "Users")
        setUsers(
          users.map((u) => (u.id === selectedItem.id ? selectedItem : u))
        );
      else if (activePage === "Orders")
        setOrders(
          orders.map((o) => (o.id === selectedItem.id ? selectedItem : o))
        );
    }
    setShowModal(false);
  };

  const handleDelete = (item) => {
    if (activePage === "Users") setUsers(users.filter((u) => u.id !== item.id));
    else if (activePage === "Orders")
      setOrders(orders.filter((o) => o.id !== item.id));
  };

  const renderPage = () => {
    if (!isLoggedIn) {
      if (activePage === "Home") {
        return (
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=80"
              alt="Banner"
              className="img-fluid rounded mb-3"
              style={{ height: "50vh", objectFit: "cover" }}
            />
            <h2>Welcome to MyCompany</h2>
            <p>
              Home page with dummy content. Add more details about your company
              here.
            </p>
          </div>
        );
      } else if (activePage === "About") {
        return (
          <div>
            <h2>About Us</h2>
            <p>Information about your company, mission, and team.</p>
          </div>
        );
      } else if (activePage === "Services") {
        return (
          <div>
            <h2>Our Services</h2>
            <p>Describe the services your company offers.</p>
          </div>
        );
      }
    }

    if (activePage === "Users") {
      const filteredUsers = users.filter(
        (u) =>
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Users List</h3>
            <Button
              variant="success"
              onClick={() => openModal("add", { name: "", email: "" })}
            >
              <FaPlus /> Add User
            </Button>
          </div>
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <FaEye
                      className="me-2"
                      style={{ cursor: "pointer" }}
                      onClick={() => openModal("view", user)}
                    />
                    <FaEdit
                      className="me-2"
                      style={{ cursor: "pointer" }}
                      onClick={() => openModal("edit", user)}
                    />
                    <FaTrash
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleDelete(user)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (activePage === "Orders") {
      const filteredOrders = orders.filter((o) =>
        o.product.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Orders List</h3>
            <Button
              variant="success"
              onClick={() =>
                openModal("add", { product: "", quantity: 1, price: "" })
              }
            >
              <FaPlus /> Add Order
            </Button>
          </div>
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.product}</td>
                  <td>{order.quantity}</td>
                  <td>{order.price}</td>
                  <td>
                    <FaEye
                      className="me-2"
                      style={{ cursor: "pointer" }}
                      onClick={() => openModal("view", order)}
                    />
                    <FaEdit
                      className="me-2"
                      style={{ cursor: "pointer" }}
                      onClick={() => openModal("edit", order)}
                    />
                    <FaTrash
                      className="text-danger"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleDelete(order)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  };

  const sidebarItems = isLoggedIn
    ? ["Users", "Orders"]
    : ["Home", "About", "Services"];

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            MyCompany
          </a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              {!isLoggedIn &&
                ["Home", "About", "Services"].map((item) => (
                  <li key={item} className="nav-item mx-2">
                    <button
                      className="btn btn-link nav-link"
                      onClick={() => setActivePage(item)}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              {!isLoggedIn && (
                <li className="nav-item mx-2 d-flex align-items-center">
                  <button
                    className="btn btn-outline-primary me-2"
                    onClick={() => setShowLogin(true)}
                  >
                    Login
                  </button>
                  <button className="btn btn-outline-danger me-2">
                    <FaGoogle />
                  </button>
                  <button className="btn btn-outline-primary">
                    <FaFacebook />
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Pre-login content */}
      {!isLoggedIn && (
        <div className="p-4 bg-light min-vh-100">{renderPage()}</div>
      )}

      {/* Login Modal */}
      {showLogin && !isLoggedIn && (
        <div
          className="d-flex justify-content-center align-items-center position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 1050 }}
        >
          <div
            className="card p-4 shadow-lg position-relative"
            style={{ maxWidth: "400px", width: "100%", borderRadius: "12px" }}
          >
            <button
              className="position-absolute top-0 end-0 btn btn-close"
              onClick={() => setShowLogin(false)}
            ></button>
            <h2 className="text-center mb-4">Login</h2>
            <form onSubmit={handleLoginSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 mb-3">
                Login
              </button>
            </form>
            <div className="d-flex justify-content-center gap-2">
              <button className="btn btn-outline-danger">
                <FaGoogle />
              </button>
              <button className="btn btn-outline-primary">
                <FaFacebook />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post-login Dashboard */}
      {isLoggedIn && (
        <div className="d-flex">
          {/* Sidebar */}
          <div
            className="bg-dark text-white p-3"
            style={{ width: "220px", minHeight: "100vh" }}
          >
            <h4 className="mb-4">Dashboard</h4>
            <ul className="list-unstyled">
              {sidebarItems.map((item) => (
                <li
                  key={item}
                  className={`p-2 rounded mb-1 ${
                    activePage === item ? "bg-secondary" : ""
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setActivePage(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {/* Main content */}
          <div className="flex-grow-1 p-4 bg-light">
            <div className="d-flex justify-content-between mb-3">
              <div className="input-group" style={{ maxWidth: "300px" }}>
                <span className="input-group-text">
                  <FaSearch />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={handleSearch}
                />
              </div>
              <button className="btn btn-outline-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
            {renderPage()}
          </div>
        </div>
      )}

      {/* Add/Edit/View Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {modalType === "view"
              ? "View"
              : modalType === "edit"
              ? "Edit"
              : "Add"}{" "}
            {activePage.slice(0, -1)}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {activePage === "Users" ? (
            <>
              <label>Name</label>
              <input
                type="text"
                className="form-control mb-3"
                value={selectedItem?.name || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, name: e.target.value })
                }
                disabled={modalType === "view"}
              />
              <label>Email</label>
              <input
                type="text"
                className="form-control"
                value={selectedItem?.email || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, email: e.target.value })
                }
                disabled={modalType === "view"}
              />
            </>
          ) : (
            <>
              <label>Product</label>
              <input
                type="text"
                className="form-control mb-3"
                value={selectedItem?.product || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, product: e.target.value })
                }
                disabled={modalType === "view"}
              />
              <label>Quantity</label>
              <input
                type="number"
                className="form-control mb-3"
                value={selectedItem?.quantity || 1}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, quantity: e.target.value })
                }
                disabled={modalType === "view"}
              />
              <label>Price</label>
              <input
                type="text"
                className="form-control"
                value={selectedItem?.price || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, price: e.target.value })
                }
                disabled={modalType === "view"}
              />
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          {modalType !== "view" && (
            <Button variant="primary" onClick={handleSave}>
              Save
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Authentication;
