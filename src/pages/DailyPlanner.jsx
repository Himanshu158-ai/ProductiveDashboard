import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Routine = () => {
  let navigate = useNavigate()
  const [time, setTime] = useState("");
  const [title, setTitle] = useState("");
  const [routines, setRoutines] = useState(() => {
    const saved = localStorage.getItem("routine");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("routine", JSON.stringify(routines));
  }, [routines]);

  const addRoutine = () => {
    if (!time || !title.trim()) return;

    setRoutines([
      ...routines,
      {
        id: Date.now(),
        time,
        title,
        done: false,
      },
    ]);

    setTime("");
    setTitle("");
  };

  const toggleDone = (id) => {
    setRoutines(
      routines.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const deleteRoutine = (id) => {
    setRoutines(routines.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen w-screen bg-linear-to-br from-[#020617] to-[#020617] text-white px-4 py-8">
      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-3 py-1 rounded-full border border-slate-700 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition"
        >
          ← Back
        </button>

        {/* Header */}
        <h1 className="text-4xl font-bold mb-8 text-center tracking-wide">
          Daily Planner
        </h1>

        {/* Input Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row gap-3">
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="bg-slate-800 px-3 py-2 rounded-lg outline-none"
          />

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Routine task (Study, Gym...)"
            className="flex-1 bg-slate-800 px-3 py-2 rounded-lg outline-none"
          />

          <button
            onClick={addRoutine}
            className="bg-indigo-500 hover:bg-indigo-600 px-6 py-2 rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* Routine Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {routines.map((item) => (
            <div
              key={item.id}
              className={`relative p-5 rounded-2xl border transition hover:-translate-y-1
                ${item.done
                  ? "bg-emerald-500/10 border-emerald-500"
                  : "bg-slate-900 border-slate-800 hover:border-indigo-500"
                }
              `}
            >
              {/* Time Badge */}
              <span className="absolute -top-3 left-4 bg-slate-950 border border-slate-700 px-3 py-1 text-xs rounded-full">
                {item.time}
              </span>

              <h3
                onClick={() => toggleDone(item.id)}
                className={`mt-4 cursor-pointer text-lg font-medium ${item.done ? "line-through text-emerald-400" : ""
                  }`}
              >
                {item.title}
              </h3>

              <div className="flex justify-between items-center mt-6">
                <span className="text-xs text-slate-400">
                  {item.done ? "Completed" : "Pending"}
                </span>

                <button
                  onClick={() => deleteRoutine(item.id)}
                  className="text-red-400 hover:text-red-500 transition"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {routines.length === 0 && (
          <p className="text-center text-slate-500 mt-12">
            Plan your day with cards 🗓️
          </p>
        )}
      </div>
    </div>
  );
};

export default Routine;
