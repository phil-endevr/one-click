"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [currentNumber, setCurrentNumber] = useState(1);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white sm:items-start">
        <h1 className="title-text">ONE CLICK</h1>
        <p className="increment-number my-20">{currentNumber}</p>
        <button
          onClick={() => {
            setCurrentNumber(currentNumber + 1);
          }}
          className="button-blue hover:cursor-pointer hover:bg-blue-200"
        >
          Click Me
        </button>
      </main>
    </div>
  );
}
