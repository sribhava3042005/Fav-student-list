import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Student List</Link>
      <Link to="/favourites">Favourite Students</Link>
    </nav>
  );
};

export default Navbar;