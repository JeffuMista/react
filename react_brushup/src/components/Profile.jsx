import React from "react";
import "../index.css";

function Profile(props) {
  return (
    <div className="profile">
      <h2>First Name: {props.firstName}</h2>
      <h2>Last Name: {props.lastName}</h2>
      <h3>Age: {props.age}</h3>
      <p>Bio: {props.bio}</p>
    </div>
  );
}

export default Profile;
