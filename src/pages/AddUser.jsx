import { useState } from "react";

export default function AddUser() {
  const [userForm, setUserForm] = useState({
    fullName: "",
    age: "",
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    setUserForm({ ...userForm, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const storedUsers = JSON.parse(localStorage.getItem("")) || [];
    const updatedUsers = [...storedUsers, userForm];

    localStorage.setItem("app", JSON.stringify(updatedUsers));

    alert("User Added Successfully!");

    setUserForm({ fullName: "", age: "", email: "", password: "" });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl border">
      <h2 className="text-2xl font-bold mb-4 text-teal-700">Add User</h2>

      <form onSubmit={handleSave} className="space-y-3">
        <input
          name="fullName" placeholder="Name" value={userForm.fullName} onChange={handleInput} className="w-full p-2 border rounded" required
        />
        <input
          name="age" type="number" placeholder="Age" value={userForm.age} onChange={handleInput} className="w-full p-2 border rounded" required
        />
        <input
          name="email" type="email" placeholder="Email" value={userForm.email} onChange={handleInput} className="w-full p-2 border rounded" required
        />
        <input
          name="password" type="password" placeholder="Password" value={userForm.password} onChange={handleInput} className="w-full p-2 border rounded" required
        />

        <button className="w-full bg-teal-600 text-white py-2 rounded font-bold">
          Save User
        </button>
      </form>
    </div>
  );
}