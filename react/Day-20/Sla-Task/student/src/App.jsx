import { useState, useEffect, useRef } from "react";
const App = () => {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });


  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const courseRef = useRef(null);


  const [editId, setEditId] = useState(null);


  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);


  const clearInputs = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = "";

    nameRef.current.focus();
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    const student = {
      id: editId || Date.now(),
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value,
      course: courseRef.current.value,
    };

    if (!student.name || !student.email || !student.age || !student.course) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editId ? student : item
        )
      );
      setEditId(null);
    } else {
      setStudents((prev) => [...prev, student]);
    }

    clearInputs();
  };


  const handleEdit = (student) => {
    nameRef.current.value = student.name;
    emailRef.current.value = student.email;
    ageRef.current.value = student.age;
    courseRef.current.value = student.course;

    setEditId(student.id);
    nameRef.current.focus();
  };


  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <div className="max-w-4xl mx-auto p-5">

        <h1 className="text-3xl font-bold text-center mb-5">
          Student Management System
        </h1>

        <form onSubmit={handleSubmit} className="grid gap-3">

          <input type="text" placeholder="Enter Name" ref={nameRef} className="border p-2 rounded" />

          <input type="email" placeholder="Enter Email" ref={emailRef} className="border p-2 rounded" />

          <input type="number" placeholder="Enter Age" ref={ageRef} className="border p-2 rounded" />

          <inpu type="text" placeholder="Enter Course" ref={courseRef} className="border p-2 rounded" />

          <button type="submit" className="bg-blue-500 text-white p-2 rounded">
            {editId ? "Update Student" : "Add Student"}
          </button>

        </form>

        <h2 className="text-xl font-bold mt-6 mb-3">
          Total Students: {students.length}
        </h2>

        {students.map((student) => (
          <div key={student.id} className="border p-4 mb-3 rounded shadow">
            <h3 className="font-bold text-lg">{student.name}</h3>

            <p>Email: {student.email}</p>
            <p>Age: {student.age}</p>
            <p>Course: {student.course}</p>

            <div className="flex gap-3 mt-3">

              <button onClick={() => handleEdit(student)} className="bg-yellow-500 text-white px-4 py-1 rounded" >
                Edit
              </button>

              <button onClick={() => handleDelete(student.id)} className="bg-red-500 text-white px-4 py-1 rounded">
                Delete
              </button>

            </div>
          </div>
        ))}

      </div>



    </>
  );
};

export default App;