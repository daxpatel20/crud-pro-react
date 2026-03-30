import { BrowserRouter as AppRouter, Routes, Route } from "react-router-dom";
import TopNav from "./components/TopNav";
import AddUser from "./pages/AddUser";
import UserList from "./pages/UserList";
import TrashBin from "./pages/TrashBin";

export default function App() {
  return (
    <AppRouter>
      <TopNav />
      <Routes>
        <Route path="/add" element={<AddUser />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/trash" element={<TrashBin />} />
        <Route
          path="/"
          element={
            <div className="flex items-center justify-center h-screen bg-gradient-to-br from-black to-gray-900">
              <h1 className="text-4xl font-bold text-teal-400 shadow-lg p-6 rounded-xl">
                CRUD APPLICATION
              </h1>
            </div>
          }
        />
      </Routes>
    </AppRouter>
  );
}
