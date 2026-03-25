import { Link } from "react-router-dom";

export default function TopNav() {
  return (
    <nav className="bg-teal-700 text-white font-bold p-4 flex justify-between items-center shadow-md">
      <div className="flex gap-6">
        <Link to="/" className="hover:text-teal-200">Home</Link>
        <Link to="/add" className="hover:text-teal-200">Add</Link>
        <Link to="/users" className="hover:text-teal-200">Users</Link>
      </div>
      <Link
        to="/trash"
        className="bg-red-600 px-3 py-1 rounded hover:bg-red-800 transition"
      >
       Deleted
      </Link>
    </nav>
  );
}