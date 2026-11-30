
import { useState, useEffect, useRef } from "react";

const App = () => {

  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState([]);

  const intervalRef = useRef(null);

  const handleStart = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;

    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((prev) => [...prev, time]);
  };

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg text-center w-96">

        <h1 className="text-3xl font-bold mb-6">
          Stopwatch
        </h1>

        <h2 className="text-5xl font-bold text-blue-600 mb-8">
          {formatTime(time)}
        </h2>

        <div className="flex justify-center gap-3 flex-wrap">

          <button onClick={handleStart}className="bg-green-500 text-white px-4 py-2 rounded" >
            Start
          </button>

          <button onClick={handleStop} className="bg-yellow-500 text-white px-4 py-2 rounded">
            Stop
          </button>

          <button onClick={handleReset}className="bg-red-500 text-white px-4 py-2 rounded">
            Reset
          </button>

          <button onClick={handleLap} className="bg-blue-500 text-white px-4 py-2 rounded" >
            Lap
          </button>

        </div>

        <div className="mt-8">

          <h2 className="text-xl font-bold mb-3">
            Lap Times
          </h2>

          {laps.length === 0 ? (<p className="text-gray-500">No laps recorded</p>) : ( laps.map((lap, index) => (
              <div
                key={index}
                className="flex justify-between border-b p-2"
              >
                <span>Lap {index + 1}</span>

                <span className="font-bold">
                  {formatTime(lap)}
                </span>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
};

export default App;
