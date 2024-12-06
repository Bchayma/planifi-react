import React, { useState, useEffect } from "react";
import axios from "axios";
import "./styles/Dashboardprojet.css";
import UserTable from "./UserTable";
import AddUserForm from "./AddUserForm";
import UpdateUserForm from "./UpdateUserForm";
import CustomModal from "./CustomModal";
import AppBar from './AppBar'
import Sidebar from './Sidebar'



const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);

  // Fetch users when the component mounts or data changes
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get("http://localhost:5000/users") // Adjust the endpoint as needed
      .then((response) => setUsers(response.data))
      .catch((error) => console.error("Error fetching users:", error));
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setEditModalOpen(true);
  };

  const handleDelete = (user_id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .delete(`http://localhost:5000/delete_user/${user_id}`)
        .then(() => {
          //alert("User deleted successfully");
          fetchUsers(); // Refresh the list after deletion
        })
        .catch((error) => console.error("Error deleting user:", error));
    }
  };

  const closeEditModal = () => {
    setEditingUser(null);
    setEditModalOpen(false);
  };

  const closeAddModal = () => {
    setAddModalOpen(false);
  };

  return (
    <div className="dashboard1">
      <div className="app-container1">
        {/* AppBar */}
        <AppBar />
      </div>
      <main className="dashboard-main1">
        <div className="app-content1">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Section */}

        </div>  
        <section className="content1">
          <h2>All Users</h2>
          <img src="/icons/add-icon.png" alt="Add" className="action-icon" onClick={() => setAddModalOpen(true)}/>
          
          <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />

          {/* Add User Modal */}
          <CustomModal isOpen={isAddModalOpen} onClose={closeAddModal}>
            <AddUserForm
              onUserAdded={() => {
                fetchUsers(); // Refresh the list after adding
                closeAddModal();
              }}
            />
          </CustomModal>

          {/* Edit User Modal */}
          <CustomModal isOpen={isEditModalOpen} onClose={closeEditModal}>
            {editingUser && (
              <UpdateUserForm
                user={editingUser}
                onUserUpdated={() => {
                  fetchUsers(); // Refresh the list after updating
                  closeEditModal();
                }}
              />
            )}
          </CustomModal>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;