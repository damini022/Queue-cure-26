import { useState, useEffect } from "react";
import axios from "axios";

function Receptionist() {
  const [data, setData] = useState(null);

  const getQueue = async () => {
    const res = await axios.get("http://localhost:5000/queue");
    setData(res.data);
  };

  useEffect(() => {
    getQueue();
  }, []);

  const addPatient = async () => {
    await axios.get("http://localhost:5000/add-patient");
    getQueue();
  };

  const callNext = async () => {
    await axios.get("http://localhost:5000/next");
    getQueue();
  };

  return (
    <div className="card">
      <h1 className="heading">🏥 Queue Cure - Reception Desk</h1>

      <div className="button-container">
        <button onClick={addPatient}>Add Patient</button>
        <button onClick={callNext}>Call Next</button>
        <button onClick={getQueue}>Refresh</button>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Current Token</h3>
          <p>{data?.currentToken?.token || "None"}</p>
        </div>

        <div className="stat-card">
          <h3>Waiting</h3>
          <p>{data?.queue?.length || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Avg Time</h3>
          <p>{data?.avgTime || 10} min</p>
        </div>
      </div>

      <div className="queue-list">
        <h2>Waiting Queue</h2>

        {data?.queue?.map((patient) => (
          <div className="token" key={patient.token}>
            Token {patient.token}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Receptionist;