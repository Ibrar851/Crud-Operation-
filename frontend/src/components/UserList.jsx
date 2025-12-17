import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Table,
  Container,
  Card,
  Badge,
  Spinner,
} from "react-bootstrap";
import { FaTrash, FaPenToSquare, FaUsers} from "react-icons/fa6";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useLocation } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); 
  const navigate = useNavigate();
  const location = useLocation();

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users");
      setUsers(res.data || []);
      setLoading(false);
    } catch (err) {
      toast.error("Failed to fetch users", {
        style: { background: "#333", color: "#fff", fontWeight: "bold" },
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  
  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message, {
        style: { background: "#41fc03", color: "#000", fontWeight: "bold" },
      });
      window.history.replaceState({}, document.title); 
    }
  }, [location.state]);

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      toast.success("User Deleted Successfully", {
        style: { background: "#BF124D", color: "#fff", fontWeight: "bold" },
      });
      fetchUsers();
    } catch (err) {
      toast.error("Delete failed: " + err.message, {
        style: { background: "#333", color: "#fff", fontWeight: "bold" },
      });
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow-lg p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold">
            <FaUsers className="me-2" /> User Management
          </h3>
          <Button
            onClick={() => navigate("/add")}
            style={{
              backgroundColor: "#5A0E24",
              border: "none",
              color: "white",
            }}
          >
             Add User
          </Button>
        </div>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : (
          <Table striped bordered hover responsive className="shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((u, index) => (
                  <tr key={u.id}>
                    {/* Display ID 1,2,3,... regardless of actual database id */}
                    <td>
                      <Badge bg="secondary">{index + 1}</Badge>
                    </td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.age}</td>
                    <td>
                      <Button
                        size="sm"
                        onClick={() => navigate(`/edit/${u.id}`)}
                        style={{
                          backgroundColor: "#67B2D8",
                          border: "none",
                          color: "white",
                        }}
                        className="me-2"
                      >
                        <FaPenToSquare />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => deleteUser(u.id)}
                        style={{
                          backgroundColor: "#BF124D",
                          border: "none",
                          color: "white",
                        }}
                      >
                        <FaTrash />
                      </Button>  
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        )}
      </Card>

      <ToastContainer position="top-right" autoClose={1500} />
    </Container>
  );
}

export default UserList;
