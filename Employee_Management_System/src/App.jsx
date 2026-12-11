
import { Routes, Route } from 'react-router-dom';

import Login from './Pages/Login.jsx';
import AdminDashboard from './Pages/AdminDashboard.jsx';
import UserDashboard from './Pages/UserDashboard.jsx';
import Register from './Pages/Register.jsx';
import Header from './Components/Header';
import ProtectedRoute from './Auth/ProtectedRoute.jsx';

import AddEmployee from './Pages/AddEmployee.jsx';
import EditEmployee from './Pages/EditEmployee.jsx';
import DeleteEmployee from './Pages/DeleteEmployee.jsx';
import GetEmployee from './Pages/GetEmployee.jsx';
import EditDetails from './Pages/EditDetails.jsx';
import SearchEmployee from './Pages/SearchEmployee.jsx';

function App() {

  return (
    <>
      <Header />

      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/create"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AddEmployee  />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/edit"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <EditEmployee  />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/get"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <GetEmployee  />
            </ProtectedRoute>
          }
        />


        <Route
          path="/admin/delete"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <DeleteEmployee  />
            </ProtectedRoute>
          }
        />



        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={['ADMIN','USER']}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

      <Route
          path="/employee/edit/:id"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <EditDetails/>
            </ProtectedRoute>
          }
        />

      <Route
          path="/employee/search"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <SearchEmployee/>
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  )
}

export default App;
