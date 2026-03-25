import { useEffect, useState } from "react";

export default function UserList() {
  const [userRecords, setUserRecords] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("app")) || [];
    setUserRecords(data);
  }, []);

  const deleteUser = (index) => {
    const users = [...userRecords];
    const removedUser = users.splice(index, 1)[0];

    const trash = JSON.parse(localStorage.getItem("user")) || [];
    localStorage.setItem("user", JSON.stringify([removedUser, ...trash]));
    localStorage.setItem("app", JSON.stringify(users));

    setUserRecords(users);
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditData({ ...userRecords[index] });
  };

  const updateUser = () => {
    const updatedUsers = [...userRecords];
    updatedUsers[editIndex] = editData;

    localStorage.setItem("app", JSON.stringify(updatedUsers));

    setUserRecords(updatedUsers);
    setEditIndex(null);
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border">
      <h2 className="text-2xl font-bold mb-6 text-teal-800 text-center">
        User Records
      </h2>

      {editIndex !== null && (
        <div className="mb-6 p-4 bg-blue-50 rounded">
          <input
            value={editData.fullName}
            onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
            placeholder="Name"
            className="p-2 border m-1"
          />
          <input
            value={editData.age}
            onChange={(e) => setEditData({ ...editData, age: e.target.value })}
            placeholder="Age"
            className="p-2 border m-1"
          />
          <button onClick={updateUser} className="bg-green-600 text-white px-4 py-2 m-1">
            Update
          </button>
        </div>
      )}

      <table className="w-full border">
        <thead className="bg-teal-600 text-white">
          <tr>
            <th className="p-3">Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {userRecords.length > 0 ? (
            userRecords.map((user, index) => (
              <tr key={index} className="text-center border-b">
                <td>{user.fullName}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>
                  <button onClick={() => startEdit(index)} className="bg-yellow-400 px-2 m-1">
                    Edit
                  </button>
                  <button onClick={() => deleteUser(index)} className="bg-red-500 text-white px-2 m-1">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}