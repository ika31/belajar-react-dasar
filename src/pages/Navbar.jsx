import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <h1>navbar</h1>
      <Link to={"/"}>home</Link>
      <Link to={"/about"}>About</Link>
      <Link to={"/Contact"}>Contact</Link>
      <Link to={"/example"}>example</Link>
    </div>
  );
};

export default Navbar;
