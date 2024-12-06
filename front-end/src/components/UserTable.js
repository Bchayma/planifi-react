import React from "react";

const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Role</th>
          <th>Joining Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.email}>
            <td>{user.fname}</td>
            <td>{user.lname}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.role}</td>
            <td>{new Date(user.createdAt).toLocaleDateString("en-GB")}</td>
            <td className="icons-espace">
              <img
                src="/icons/edit-icon.png"
                alt="Edit"
                className="action-icon"
                onClick={() => onEdit(user)}
              />
              <img
                src="/icons/delete-icon.png"
                alt="Delete"
                className="action-icon"
                onClick={() => onDelete(user.email)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;