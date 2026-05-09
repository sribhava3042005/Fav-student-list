import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const FavouriteStudents = () => {

  const { favourites, removeFavourite } =
    useContext(StudentContext);

  return (
    <div className="container">
      <h2>Favourite Students❤️</h2>

      {favourites.length === 0 ? (
        <p>No favourite students added.</p>
      ) : (
        favourites.map((student) => (
          <div className="card" key={student.id}>
            <h3>{student.name}</h3>
            <p>Roll No: {student.roll}</p>

            <button
              onClick={() => removeFavourite(student.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default FavouriteStudents;