import { useState } from "react";
import {
  Modal,
  Button,
  Navbar,
  Nav,
  Container,
  Table,
  Form,
  Card,
} from "react-bootstrap";
import {
  FaEye,
  FaEdit,
  FaTrash,
  FaPlus,
  FaGoogle,
  FaFacebook,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function AuthenticationStatic() {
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

  // Login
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

  // Search
  const handleSearch = (e) => setSearchTerm(e.target.value);

  // Modal
  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item || {});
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

  // Render Pages
  const renderPage = () => {
    if (activePage === "Users" || activePage === "Orders") {
      const data = activePage === "Users" ? users : orders;
      const filtered = data.filter((item) =>
        (activePage === "Users" ? item.name : item.product)
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );

      return (
        <Card className="shadow p-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Form.Control
              type="text"
              placeholder={`Search ${activePage.toLowerCase()}...`}
              value={searchTerm}
              onChange={handleSearch}
              style={{ width: "250px" }}
            />
            <Button variant="success" onClick={() => openModal("add")}>
              <FaPlus /> Add {activePage.slice(0, -1)}
            </Button>
          </div>

          <Table striped bordered hover responsive className="align-middle">
            <thead className="table-dark">
              <tr>
                {activePage === "Users" ? (
                  <>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                  </>
                ) : (
                  <>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Price</th>
                  </>
                )}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="table-row-hover">
                  {activePage === "Users" ? (
                    <>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                    </>
                  ) : (
                    <>
                      <td>{item.id}</td>
                      <td>{item.product}</td>
                      <td>{item.quantity}</td>
                      <td>{item.price}</td>
                    </>
                  )}
                  <td>
                    <Button
                      size="sm"
                      variant="info"
                      className="me-2"
                      onClick={() => openModal("view", item)}
                    >
                      <FaEye />
                    </Button>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => openModal("edit", item)}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(item)}
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      );
    } else {
      return (
        <h4 className="text-center mt-5 text-muted">Welcome! Please login.</h4>
      );
    }
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar expand="lg" className="bg-dark navbar-dark shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold">🚀 My Dashboard</Navbar.Brand>
          <Nav className="me-auto">
            {isLoggedIn && (
              <>
                <Nav.Link onClick={() => setActivePage("Users")}>
                  Users
                </Nav.Link>
                <Nav.Link onClick={() => setActivePage("Orders")}>
                  Orders
                </Nav.Link>
              </>
            )}
          </Nav>
          <Nav>
            {!isLoggedIn ? (
              <Button
                variant="outline-light"
                onClick={() => setShowLogin(true)}
              >
                Login
              </Button>
            ) : (
              <Button variant="outline-danger" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">{renderPage()}</Container>

      {/* Login Modal */}
      <Modal show={showLogin} onHide={() => setShowLogin(false)} centered>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>User Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleLoginSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">
              Login
            </Button>
            <div className="d-flex justify-content-around mt-3">
              <Button variant="danger">
                <FaGoogle /> Google
              </Button>
              <Button variant="primary">
                <FaFacebook /> Facebook
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* CRUD Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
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
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                className="mb-3"
                value={selectedItem?.name || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, name: e.target.value })
                }
                disabled={modalType === "view"}
              />
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="text"
                value={selectedItem?.email || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, email: e.target.value })
                }
                disabled={modalType === "view"}
              />
            </>
          ) : (
            <>
              <Form.Label>Product</Form.Label>
              <Form.Control
                type="text"
                className="mb-3"
                value={selectedItem?.product || ""}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, product: e.target.value })
                }
                disabled={modalType === "view"}
              />
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                type="number"
                className="mb-3"
                value={selectedItem?.quantity || 1}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, quantity: e.target.value })
                }
                disabled={modalType === "view"}
              />
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="text"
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

export default AuthenticationStatic;
