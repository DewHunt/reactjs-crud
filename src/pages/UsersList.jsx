import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get("/users");
        if (!ignore) {
          setUsers(response.data);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message || "Failed to load users");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };
    loadUsers();

    return () => {
      ignore = true;
    };
  }, []);

  const actionsTemplate = (rowData) => (
    <>
      <Button
        className="p-button-sm p-button-warning mr-3"
        icon="pi pi-user-edit"
        outlined
        rounded
        raised
        onClick={() => navigate(`/edit/${rowData.id}`)}
      />
      <Button className="p-button-sm p-button-danger" icon="pi pi-trash" outlined rounded raised />
    </>
  );

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <div className="flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">All Users</h2>
        <Button
          label="Add New User"
          className="p-button-sm p-button-primary"
          icon="pi pi-user-plus"
          outlined
          rounded
          raised
          onClick={() => navigate("/add")}
        />
      </div>
      <DataTable value={users} showGridlines stripedRows size="small" paginator rows={5} filterDisplay="row">
        <Column field="name" header="Name" sortable filter filterPlaceholder="Search by name"></Column>
        <Column
          field="username"
          header="Username"
          sortable
          filter
          filterPlaceholder="Search by username"
          style={{ width: "19%" }}
        ></Column>
        <Column field="email" header="Email" sortable filter filterPlaceholder="Search by email"></Column>
        <Column field="age" header="age" sortable filter filterPlaceholder="Search by age" style={{ width: "16%" }}></Column>
        <Column
          header="Actions"
          body={actionsTemplate}
          style={{ width: "13%" }}
          headerStyle={{ textAlign: "center" }}
          bodyStyle={{ textAlign: "center" }}
        ></Column>
      </DataTable>
    </>
  );
}
