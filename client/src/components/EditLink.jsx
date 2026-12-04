import { Link } from "react-router";
import editIcon from "../assets/edit.png";
import { editClass } from "./classes";

export default function EditLink({ endpoint }) {
  return (
    <Link to={endpoint} className={editClass.link}>
      <img src={editIcon} alt="Change profile photo" className={editClass.icon} />
    </Link>
  );
}
