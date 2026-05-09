import { createContext, useState } from "react";

export const StudentContext = createContext();

const StudentProvider = ({ children }) => {

  const [favourites, setFavourites] = useState([]);

  
  const addFavourite = (student) => {

    
    const alreadyExists = favourites.find(
      (fav) => fav.id === student.id
    );

    if (!alreadyExists) {
      setFavourites([...favourites, student]);
    }
  };

  
  const removeFavourite = (id) => {
    const updatedList = favourites.filter(
      (student) => student.id !== id
    );

    setFavourites(updatedList);
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export default StudentProvider;