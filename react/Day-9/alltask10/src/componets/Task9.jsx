const Task9 = () => {

  const student = {
    name: "Arun",
    age: 0,
    city: null,
    phone: undefined
  };

  return (
    <>
      <h2>Student Details</h2>

      <h3>Name: {student.name ?? "Not Available"}</h3>

      <h3>Age: {student.age ?? "Not Available"}</h3>

      <h3>City: {student.city ?? "Not Available"}</h3>

      <h3>Phone: {student.phone ?? "Not Available"}</h3>
    </>
  );
};

export default Task9;