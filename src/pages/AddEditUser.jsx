import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import { InputText } from "primereact/inputtext";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { userSchema } from "../validation/userSchema";

export default function AddEditUser({ toast }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({ resolver: yupResolver(userSchema) });

  const onSubmit = async (data) => {
    if (id) {
      await api.put(`/users/${id}`, data);
      toast.current.show({
        severity: "success",
        summary: "Update",
        detail: "User updated successfully",
        life: 2000,
      });
    } else {
      await api.post("/users", data);
      toast.current.show({
        severity: "success",
        summary: "Added",
        detail: "User added successfully",
        life: 2000,
      });
    }
    navigate("/");
  };

  useEffect(() => {
    if (id) {
      api.get(`/users/${id}`).then((response) => {
        Object.keys(response.data).forEach((key) => {
          setValue(key, response.data[key]);
        });
      });
    }
  }, [id, setValue]);

  return (
    <>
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
      <form className="p-fluid" action={handleSubmit(onSubmit)}>
        <div className="field">
          <label>Name</label>
          <InputText {...register("name")} className={errors.name ? "p-invalid" : ""} />
          <small className="p-error">{errors.name?.message}</small>
        </div>

        <div className="field">
          <label>Username</label>
          <InputText {...register("username")} className={errors.username ? "p-invalid" : ""} />
          <small className="p-error">{errors.username?.message}</small>
        </div>

        <div className="field">
          <label>Email</label>
          <InputText {...register("email")} className={errors.email ? "p-invalid" : ""} />
          <small className="p-error">{errors.email?.message}</small>
        </div>

        <div className="field">
          <label>Age</label>
          <Controller
            name="age"
            control={control}
            render={({ field }) => (
              <InputNumber
                value={field.value}
                onValueChange={(e) => field.onChange(e.value)}
                className={errors.age ? "p-invalid" : ""}
              />
            )}
          />
          <small className="p-error">{errors.age?.message}</small>
        </div>

        <Button label={id ? "Update" : "Save"} icon="pi pi-save" />
      </form>
    </>
  );
}
