import "./UserCard.css";
import React from "react";
import wasimpic from "../assets/wasimpic.jpeg";
const UserCard = (props) => {
  return (
    <div className="user-container">
      <p id="user-name">{props.name}</p>
      <img id="user-img" src={wasimpic} alt="" />
      <p id="user-desc">{props.desc}</p>
    </div>
  );
};

export default UserCard;
