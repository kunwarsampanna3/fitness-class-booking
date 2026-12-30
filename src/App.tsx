import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ClassCreate from "./pages/ClassCreate";
import ClassDetails from "./pages/ClassDetails";
import ClassEdit from "./pages/ClassEdit";
import Classes from "./pages/Classes";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ManageClasses from "./pages/ManageClasses";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classes/:id" element={<ClassDetails />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="/manage" element={<ManageClasses />} />
          <Route path="/manage/new" element={<ClassCreate />} />
          <Route path="/manage/:id/edit" element={<ClassEdit />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
