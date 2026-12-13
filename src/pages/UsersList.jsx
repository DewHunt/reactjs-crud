import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function UsersList({ toast }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadUsers = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/users", { signal });
      setUsers(response.data);
    } catch (error) {
      if (signal?.aborted) return;

      setError(error.message || "Failed to load users");
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      loadUsers(controller.signal);
    })();

    return () => {
      controller.abort();
    };
  }, [loadUsers]);

  const deleteUser = (id) => {
    confirmDialog({
      message: "Are you sure you want to delete this user?",
      header: "Delete confirmation",
      icon: "pi pi-exclamation-triangle",
      accept: async () => {
        try {
          await api.delete(`/users/${id}`);
          toast.current.show({
            severity: "success",
            summary: "Deleted",
            detail: "User deleted successfully",
            life: 2000,
          });
          await loadUsers();
        } catch (error) {
          setError(error.message || "Failed to delete user");
        }
      },
    });
  };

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
      <Button
        className="p-button-sm p-button-danger"
        icon="pi pi-trash"
        outlined
        rounded
        raised
        onClick={() => deleteUser(rowData.id)}
      />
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
