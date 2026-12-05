import React from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-100 flex flex-col items-center justify-center gap-3">
      <h1 className="text-5xl font-bold">Salom!</h1>
      <p className="underline">Qayerga borasiz?</p>
      <div>
        <button
          onClick={() => {
            navigate("/books");
          }}
          className="px-8 py-1 bg-purple-300 mx-1 border rounded-xl"
        >
          Kitoblar
        </button>
        <button
          onClick={() => {
            navigate("/favorite");
          }}
          className="px-8 py-1 bg-purple-300 mx-1 border rounded-xl"
        >
          Sevimlilar
        </button>
      </div>
    </div>
  );
};

export default Index;
