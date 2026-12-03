import React from "react";

const AddEmployee = ({
  name,
  setName,
  address,
  setAddress,
  mobile,
  setMobile,
  department,
  setDepartment,
  handleAddEmployees,
  handleEditEmployees,
  edit,
  editName,
  setEditName,
  editAddress,
  setEditAddress,
  editMobile,
  setEditMobile,
  salary,
  setSalary,
  editSalary,
  setEditSalary,
  editDepartment,
  setEditDepartment,
}) => {
  return (
    <div className="p-10 flex-1">
      <h2 className="text-3xl font-bold text-center py-4">
        {edit ? "Update Employee" : "Add Employee"}
      </h2>
      <form
        onSubmit={edit ? handleEditEmployees : handleAddEmployees}
        className="flex  flex-col gap-4  flex-wrap bg-white shadow-lg border border-gray-300 p-4 rounded-lg"
      >
        <div className="flex gap-4">
          <div className="flex flex-col gap-4 w-full">
            <label className="text-xl font-bold">Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              value={edit ? editName : name}
              className="border border-gray-300 p-2 rounded-lg "
              onChange={
                edit
                  ? (e) => setEditName(e.target.value)
                  : (e) => setName(e.target.value)
              }
            />
          </div>
          <div className="flex flex-col gap-4 w-full">
            <label className="text-xl font-bold">Address</label>
            <textarea
              type="text"
              placeholder="Enter Address"
              value={edit ? editAddress : address}
              className="border border-gray-300 p-2 rounded-lg "
              onChange={
                edit
                  ? (e) => setEditAddress(e.target.value)
                  : (e) => setAddress(e.target.value)
              }
            />
          </div>
        </div>
        <div className="flex gap-4 ">
          <div className="flex flex-col gap-4 w-full">
            <label className="text-xl font-bold">Mobile</label>
            <input
              type="number"
              placeholder="Enter Mobile"
              value={edit ? editMobile : mobile}
              className="border border-gray-300 p-2 rounded-lg "
              onChange={
                edit
                  ? (e) => setEditMobile(e.target.value)
                  : (e) => setMobile(e.target.value)
              }
            />
          </div>
          <div className="flex flex-col gap-4 w-full">
            <label className="text-xl font-bold">Department</label>
            <input
              type="text"
              placeholder="Enter Department"
              value={edit ? editDepartment : department}
              className="border border-gray-300 p-2 rounded-lg "
              onChange={
                edit
                  ? (e) => setEditDepartment(e.target.value)
                  : (e) => setDepartment(e.target.value)
              }
            />
          </div>

          <div className="flex flex-col gap-4">
            <label className="text-xl font-bold">Salary</label>
            <input
              type="text"
              placeholder="Enter Salary"
              value={edit ? editSalary : salary}
              className="border border-gray-300 p-2 rounded-lg "
              onChange={
                edit
                  ? (e) => setEditSalary(e.target.value)
                  : (e) => setSalary(e.target.value)
              }
            />
          </div>
        </div>
        <button className="bg-red-400 text-white rounded-lg py-2 px-4">
          {edit ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;
