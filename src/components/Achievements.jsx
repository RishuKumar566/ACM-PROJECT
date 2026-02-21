// import React from "react";
// import avatar from "../assets/avtar.jpg"
// import './Achievements.css'

// function Achievements({name, post, link, role}) {

//   return (
//     <div className="cardMain">
//       <div className="left">
//         <div className="card-image">
//           <img
//             src={avatar}
//             alt=""
//             onerror="this.onerror=null; this.src='';"
//           />
//         </div>
//         <div className="right">
//           <a href={link}><h2>{name}</h2></a>
//           <p>(&nbsp;{post}&nbsp;)</p>
//           <p>(&nbsp;{role}&nbsp;)</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Achievements;












// components/Achievements.jsx
import React, { useState } from "react";
import avatar from "../assets/avtar.jpg";
import './Achievements.css';

function Achievements({ name, post, link, role }) {
  const [imgSrc, setImgSrc] = useState(avatar);

  return (
    <div className="cardMain">
      <div className="left">
        <div className="card-image">
          <img
            src={imgSrc}
            alt={`${name}'s avatar`}
            onError={() => setImgSrc(avatar)} // fallback if broken
          />
        </div>
        <div className="right">
          <a href={link} target="_blank" rel="noopener noreferrer">
            <h2>{name}</h2>
          </a>
          <p>{post}</p>
          <p>{role}</p>
        </div>
      </div>
    </div>
  );
}

export default Achievements;
