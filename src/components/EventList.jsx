import React from "react";
import "./EventList.css";

function EventList() {
  return (
    <div className="eventMain">
      <h1>ALL EVENTS</h1>
      <div style={{display:"flex", flexWrap:"wrap", gap:"30px"}}>
        <div className="eventCard">
          <button className="deleteButton">✖</button>
          <div className="eventContent">
            <p className="eventName">Event name</p>
            <p className="eventDescription">
              ACM Coding Contest challenges brilliant minds to solve algorithmic
              problems, showcasing coding skills, logical thinking, and
              competitive programming excellence nationwide.
            </p>
            <a className="eventLink" href="#">
              Event Link
            </a>
          </div>
        </div>
      </div>
      {/* Repeat <div className="eventCard">...</div> for more events */}
    </div>
  );
}

export default EventList;