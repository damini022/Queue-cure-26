import { useState, useEffect } from "react";
import axios from "axios";

function Patient() {
  const [data, setData] = useState(null);

  const getQueue = async () => {
    const res = await axios.get("http://localhost:5000/queue");
    setData(res.data);
  };

  useEffect(() => {
    getQueue();

    const interval = setInterval(() => {
      getQueue();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card">
      <h1 className="heading">🧑 Queue Cure - Waiting Room</h1>

      <div className="stats">
        <div className="stat-card">
          <h3>Current Token</h3>
          <p>{data?.currentToken?.token || "None"}</p>
        </div>

        <div className="stat-card">
          <h3>Tokens Ahead</h3>
          <p>{data?.queue?.length || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Estimated Wait</h3>
          <p>
            {(data?.queue?.length || 0) *
              (data?.avgTime || 10)} min
          </p>
        </div>
      </div>
    </div>
  );
}

export default Patient;