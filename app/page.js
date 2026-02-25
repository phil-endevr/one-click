"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [currentNumber, setCurrentNumber] = useState(1);
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col justify-center items-center py-32 px-16 bg-white">
        <div className="flex flex-col items-center">
          <h1 className="title-text text-center text-lg">ONE CLICK</h1>
          <p className="increment-number my-10 text-center">{currentNumber}</p>
          <button
            onClick={() => {
              setCurrentNumber(currentNumber + 1);
            }}
            className="button-blue hover:cursor-pointer hover:bg-blue-200 px-6 py-3 rounded-lg text-white"
          >
            Click Me
          </button>
        </div>
      </main>
    </div>
  );
}
