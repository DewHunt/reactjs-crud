import { Button } from "primereact/button";
import { useNavigate, useParams } from "react-router-dom";

export default function AddEditUser() {
  const navigate = useNavigate();
  const id = useParams();

  return (
    <div className="flex justify-content-between align-items-center mb-3">
      <h2 className="m-0">{id ? "Edit User" : "Add User"}</h2>
      <Button
        label="User List"
        className="p-button-sm p-button-primary"
        icon="pi pi-users"
        outlined
        rounded
        raised
        onClick={() => navigate("/")}
      />
    </div>
  );
}
