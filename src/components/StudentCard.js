import { useState } from "react";

function StudentCard(props) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{
      textAlign: "center", 
      alignItems: "center", 
      background: "#222121",
      border:"1px solid gray",
      padding: "15px",
      margin: "0 auto",
      color: "white",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      width: "50%",

    }}>
      <h2>{props.name}</h2>

      <button style={{
        padding: "12px",
        background: "#111",
        color: "#fff",
        borderRadius: "12px",
      }} onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <div>
          <p>Age: {props.age}</p>
          <p>Hobby: {props.hobby}</p>
        </div>
      )}
    </div>
  );
}

export default StudentCard;