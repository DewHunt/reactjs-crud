import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import AddEditUser from "./pages/AddEditUser";
import UsersList from "./pages/UsersList";

function App() {
  const toast = useRef(null);

  return (
    <BrowserRouter>
      <Toast ref={toast} />
      <ConfirmDialog />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<UsersList toast={toast} />} />
          <Route path="/add" element={<AddEditUser toast={toast} />} />
          <Route path="/edit/:id" element={<AddEditUser toast={toast} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
