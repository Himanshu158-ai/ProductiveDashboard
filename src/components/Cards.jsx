
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Cards = ({ data,theme}) => {
  const navigate = useNavigate();
  return (
    <div className="relative h-70 rounded-xl overflow-hidden shadow-lg group cursor-pointer" onClick={()=>{
      navigate(data.path);
    }}>
      <img
        src={data.image}
        alt={data.title}
        className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
      />

      {/* Dark Overlay */}
      <div className={`absolute inset-0 ${theme==="dark"? "bg-black/70":"bg-black/40"}`}></div>

      {/* Content */}
      <div className="absolute bottom-0 p-4 z-10">
        <h2 className="text-xl font-bold text-white">{data.title}</h2>
        <p className="text-sm opacity-80 text-white">{data.description}</p>
      </div>
    </div>
  );
};

export default Cards;
