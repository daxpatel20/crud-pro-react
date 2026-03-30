import { useEffect, useState } from "react";

export default function TrashBin() {
  const [deletedRecords, setDeletedRecords] = useState([]);

  useEffect(() => {
    const trash = JSON.parse(localStorage.getItem("user")) || [];
    setDeletedRecords(trash);
  }, []);

  const restoreUser = (index) => {
    const trash = [...deletedRecords];
    const restoredUser = trash.splice(index, 1)[0];

    const users = JSON.parse(localStorage.getItem("app")) || [];

    localStorage.setItem("app", JSON.stringify([...users, restoredUser]));
    localStorage.setItem("user", JSON.stringify(trash));

    setDeletedRecords(trash);
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-xl text-red-600 font-bold mb-4 text-center">
        Deleted Users
      </h2>

      <table className="w-full border">
        <thead className="bg-red-200">
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {deletedRecords.length > 0 ? (
            deletedRecords.map((item, index) => (
              <tr key={index} className="text-center border-b">
                <td>{item.fullName}</td>
                <td>{item.age}</td>
                <td>{item.email}</td>
                <td>
                  <button
                    onClick={() => restoreUser(index)}
                    className="bg-green-500 text-white px-3 py-1"
                  >
                    Restore
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">trash is Empty</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
