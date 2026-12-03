import React from "react";
import { useEffect } from "react";

const EmployeeList = ({
  employees,
  handleDelete,
  handleEdit,
  search,
  setSearch,
  filteredEmployees,
  setFilteredEmployees,
  sorting,
  setSorting,
  dept,
  setDept,
  indexOfFirstEmployee,
  indexOfLastEmployee,
  itemsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const currentEmployees = filteredEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee,
  );

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  useEffect(() => {
    let result = [...employees];

    if (search.trim()) {
      result = result.filter((emp) =>
        emp.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
    if (sorting === "Ascending") {
      result = result.sort((a, b) => a.salary - b.salary);
    } else if (sorting === "Descending") {
      result = result.sort((a, b) => b.salary - a.salary);
    }

    if (dept !== "All") {
      result = result.filter((item) => item.department === dept);
    }

    setFilteredEmployees(result);
  }, [employees, search, sorting, dept]);

  if (employees.length < 0) return;
  return (
    <div className="px-10 py-4 flex-1">
      <h2 className="text-3xl text-center font-bold py-4">Employee List</h2>

      <div className="flex justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="border border-gray-300 p-2 mb-4 rounded-lg"
        />
        <div className="flex gap-4">
          <p>
            Filter By Department :{" "}
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg"
            >
              <option value="All">All</option>
              <option value="Home Minister">Home Minister</option>
              <option value="HR">HR</option>
              <option value="IT">IT</option>
              <option value="Finance">Finance</option>
            </select>
          </p>
          <p>
            Sort by Salary:{" "}
            <select
              value={sorting}
              onChange={(e) => setSorting(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg"
            >
              <option value="Ascending">Ascending</option>
              <option value="Descending">Descending</option>
            </select>
          </p>
        </div>
      </div>

      {currentEmployees.length > 0 ? (
        <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-300">
          <table className="w-full ">
            <thead className="bg-yellow-500 w-full text-white">
              <tr>
                <th className="py-4">ID</th>
                <th className="py-4">Name</th>
                <th className="py-4">Address</th>
                <th className="py-4">Mobile</th>
                <th className="py-4">Department</th>
                <th className="py-4">Salary</th>
                <th className="py-4">Action</th>
              </tr>
            </thead>
            <tbody className="text-center mt-4">
              {currentEmployees?.map((emp) => (
                <tr className="border-b border-gray-300">
                  <td className="py-4">{emp.id}</td>
                  <td className="py-4">{emp.name}</td>
                  <td className="py-4">{emp.address}</td>
                  <td className="py-4">{emp.mobile}</td>

                  <td className="py-4">{emp.department}</td>
                  <td className="py-4">{emp.salary}</td>
                  <td className="flex gap-4  py-4">
                    <button
                      className="bg-red-600 text-white py-2 px-4 rounded-lg cursor-pointer"
                      onClick={() => handleEdit(emp.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-black text-white py-2 px-4 rounded-lg cursor-pointer"
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2 rounded ${
                  currentPage === index + 1
                    ? "bg-orange-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      ) : (
        "No Data Found"
      )}
    </div>
  );
};

export default EmployeeList;
