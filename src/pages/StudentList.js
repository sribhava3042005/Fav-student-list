import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const StudentList = () => {

  const { addFavourite } = useContext(StudentContext);

  const students = [
    { id: 1, name: "Sangavi", roll: "101" },
    { id: 2, name: "Ragavi", roll: "102" },
    { id: 3, name: "Kavin", roll: "103" },
    { id: 4, name: "Meena", roll: "104" },
  ];

  return (
    <div className="container">
      <h2>Student List👩‍🎓</h2>

      {students.map((student) => (
        <div className="card" key={student.id}>
          <h3>{student.name}</h3>
          <p>Roll No: {student.roll}</p>

          <button onClick={() => addFavourite(student)}>
            Add to Favourite
          </button>
        </div>
      ))}
    </div>
  );
};

export default StudentList;