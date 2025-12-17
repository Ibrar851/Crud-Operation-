import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Form, Button, Card } from "react-bootstrap";
import { FaFloppyDisk, FaPenToSquare, FaArrowLeft } from "react-icons/fa6";
import { useParams, useNavigate } from "react-router-dom";

function UserForm() {
  const [user, setUser] = useState({ name: "", email: "", age: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users/" + id);
      if (res.data) setUser(res.data);
    } catch (err) {
      alert("Failed to load user"); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(`http://localhost:5000/users/${id}`, user);
        navigate("/", { state: { message: "User Updated Successfully" } });
      } else {
        await axios.post("http://localhost:5000/users", user);
        navigate("/", { state: { message: "User Added Successfully" } });
      }
    } catch (err) {
      alert("Save failed: " + err.message); 
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow-lg p-4">
        <Button
          className="mb-3"
          onClick={() => navigate("/")}
          style={{ backgroundColor: "#5A0E24", border: "none", color: "white" }}
        >
          <FaArrowLeft className="me-2" /> Back
        </Button>

        <h3 className="fw-bold mb-4">
          {id ? (
            <>
              <FaPenToSquare className="me-2" /> Edit User
            </>
          ) : (
            <>
              <FaFloppyDisk className="me-2" /> Add User
            </>
          )}
        </h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              placeholder="Enter name"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              value={user.email}
              type="email"
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="Enter email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Age</Form.Label>
            <Form.Control
              value={user.age}
              type="number"
              onChange={(e) => setUser({ ...user, age: e.target.value })}
              placeholder="Enter age"
              required
            />
          </Form.Group>

          <Button
            type="submit"
            style={{ backgroundColor: "#5A0E24", border: "none", color: "white" }}
          >
            {id ? (
              <>
                <FaPenToSquare className="me-2" /> Update
              </>
            ) : (
              <>
                <FaFloppyDisk className="me-2" /> Save
              </>
            )}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default UserForm;
