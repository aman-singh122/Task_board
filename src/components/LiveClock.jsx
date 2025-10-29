import React, { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div style={{ fontSize: "1.2rem", fontWeight: "bold", marginTop: "10px" }}>
      🕒 {time.toLocaleTimeString()}
    </div>
  );
}
