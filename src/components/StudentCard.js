import { useState } from "react";


function StudentCard() {
  const [cgpa, setCgpa] = useState(8.7);

  return (
    <div className="content" style={{width:"450px" ,
      justifyContent:"center",
      marginLeft:"300px",
      marginTop:"100px"
    }}>
      <div className="card" style={{textAlign:"center"}}>
        <h1>Welcome, Janani 👋</h1>
        <p>Student Dashboard</p>

        <h3>Student Profile</h3>
        <p><strong>Name:</strong> Janani</p>
        <p><strong>Department:</strong> EIE</p>

        <label>
          CGPA:
          <input
            type="number"
            step="0.1"
            value={cgpa}
            onChange={(e) => setCgpa(Number(e.target.value))}
          />
        </label>

        <p>
          Performance:{" "}
          <strong style={{ color: cgpa > 8 ? "green" : "red" }}>
            {cgpa > 8 ? "Excellent" : "Needs Improvement"}
          </strong>
        </p>
      </div>
    </div>
  );
}

export default StudentCard;
