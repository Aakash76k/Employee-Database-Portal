import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import { useEffect } from "react";

function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [editDepartment, setEditDepartment] = useState("");
  const [editSalary, setEditSalary] = useState("");
  const [search, setSearch] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [sorting, setSorting] = useState("Ascending");
  const [dept, setDept] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLastEmployee = currentPage * itemsPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - itemsPerPage;

  const handleAddEmployees = (e) => {
    e.preventDefault();
    const newEmployee = {
      id: Date.now(),
      name,
      address,
      mobile,
      department,
      salary,
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setAddress("");
    setMobile("");
    setDepartment("");
    setSalary("");
  };

  const handleEditEmployees = (e) => {
    e.preventDefault();
    if (edit) {
      setEmployees(
        employees.map((prev) =>
          prev.id === editId
            ? {
                ...prev,
                name: editName,
                address: editAddress,
                mobile: editMobile,
                department: editDepartment,
                salary: editSalary,
              }
            : prev,
        ),
      );
    }
    setEdit(false);
    setEditId(null);
    setEditName("");
    setEditAddress("");
    setEditMobile("");
    setEditDepartment("");
    setEditSalary("");
  };

  const handleEdit = (id) => {
    setEdit(true);
    const updated = employees.find((emp) => emp.id === id);
    setEditId(updated.id);
    setEditName(updated.name);
    setEditAddress(updated.address);
    setEditMobile(updated.mobile);
    setEditDepartment(updated.department);
    setEditSalary(updated.salary);
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div className="flex flex-col">
      <AddEmployee
        name={name}
        setName={setName}
        address={address}
        setAddress={setAddress}
        mobile={mobile}
        setMobile={setMobile}
        department={department}
        setDepartment={setDepartment}
        salary={salary}
        setSalary={setSalary}
        handleAddEmployees={handleAddEmployees}
        edit={edit}
        editName={editName}
        setEditName={setEditName}
        editAddress={editAddress}
        setEditAddress={setEditAddress}
        editMobile={editMobile}
        setEditMobile={setEditMobile}
        editDepartment={editDepartment}
        setEditDepartment={setEditDepartment}
        editSalary={editSalary}
        setEditSalary={setEditSalary}
        handleEditEmployees={handleEditEmployees}
      />
      <EmployeeList
        employees={employees}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        search={search}
        setSearch={setSearch}
        filteredEmployees={filteredEmployees}
        setFilteredEmployees={setFilteredEmployees}
        setSorting={setSorting}
        sorting={sorting}
        dept={dept}
        setDept={setDept}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
        indexOfFirstEmployee={indexOfFirstEmployee}
        indexOfLastEmployee={indexOfLastEmployee}
      />
    </div>
  );
}

export default App;
