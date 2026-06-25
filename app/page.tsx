"use client"; // enables client-side interactivity
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 py-16 px-8 bg-white dark:bg-black rounded-lg shadow-md">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <h1 className="text-3xl font-bold text-black dark:text-white">
          Counter Example
        </h1>

        <p className="text-xl text-gray-700 dark:text-gray-300">
          Current Count: {count}
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Increment
          </button>
          <button
            onClick={() => setCount(count - 1)}
            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
          >
            Decrement
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 rounded bg-gray-600 text-white hover:bg-gray-700"
          >
            Reset
          </button>
        </div>
      </main>
    </div>
  );
}
