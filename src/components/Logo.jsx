import { Link } from "react-router-dom";
import { PenIcon } from "./Icons";

function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick}>
      <PenIcon size={20} />
      <span>Blogify</span>
    </Link>
  );
}

export default Logo;
