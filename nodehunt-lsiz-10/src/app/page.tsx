"use client";

import { easeInOut, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaCheck, FaTimes } from "react-icons/fa";

type Star = {
  top: string;
  left: string;
  size: string;
  animationDuration: string;
};

const encodingMap: Record<string, number> = {
  qakw: 1,
  eaar: 2,
  truy: 3,
  uhii: 4,
  osap: 5,
  aris: 6,
  dsuf: 7,
  gnah: 8,
  jark: 9,
  lsiz: 10,
  xprc: 11,
};

export default function Home() {
  const [stars, setStars] = useState<Star[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const isDesktop = !isMobile;

  useEffect(() => {
    const generateStars = () => {
      return [...Array(25)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 4 + 1}px`,
        animationDuration: `${Math.random() * 15 + 30}s`,
      }));
    };
    setStars(generateStars());
  }, []);

  useEffect(() => {
    const path = window.location.hostname;
    const encoding = path.split("-")[1]?.split(".")[0];
    if (!encoding) return;
    const nodeNumber = encodingMap[encoding];
    if (!nodeNumber) return;
    const visited = JSON.parse(localStorage.getItem("visitedNodes") || "[]");
    visited.push(nodeNumber);
    localStorage.setItem("visitedNodes", JSON.stringify(visited));
  }, []);

  const handlePasscodeSubmit = () => {
    if (passcode.toLowerCase() === "out") {
      window.location.href = "https://nodehunt-out.vercel.app"; // replace with URL for pogu2
    } else if (passcode.toLowerCase() === "pogu9") {
      window.location.href = "https://nodehunt-jark.vercel.app"; // replace with URL for pogu3
    } else {
      setError("Passcode is incorrect");
    }
  };

  return (
    <>
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="-z-50 absolute bg-white rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          animate={{
            x: [0, 50, -50, 50, -50, 0],
            y: [0, -50, 50, -50, 50, 0],
          }}
          transition={{
            duration: Math.random() * 15 + 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="min-h-screen min-w-screen flex flex-col items-center justify-start text-center">
        <div className="flex flex-row items-center justify-center px-4 sm:px-10 w-full h-fit">
          {isDesktop && (
            <Image
              src="/siam-white.png"
              alt="siam logo"
              width={300}
              height={300}
              className="mt-[2rem] mb-[4rem]"
            />
          )}
          {isMobile && (
            <Image
              src="/siam-white.png"
              alt="siam logo"
              width={140}
              height={140}
              className="-mt-[2.15rem]"
            />
          )}
        </div>
        <div className="w-fit h-auto">
          <h1 className="sm:text-[7.5rem] text-[2.7rem] sm:-mt-16 -mt-6 text-white">
            NodeHunt
          </h1>
        </div>
        <div className="min-w-screen h-auto mt-5 flex flex-col items-center justify-center">
          <h3 className="sm:text-2xl mb-10 text-xl">
            Here&apos;s your question, good luck!
          </h3>
          <div className="relative flex flex-col items-center justify-center w-full h-max gap-y-5">
            <div className="p-1 relative break-words w-[88rem] h-fit bg-gradient-to-r from-[#4b3225] via-[#3d4d70] to-[#2b3350] rounded-lg">
              <div className="flex items-center justify-left bg-white/75 w-full p-4 h-full rounded-lg text-[1.3rem] px-5">
                <pre className="whitespace-pre-wrap break-words bg-transparent text-left w-full">
                  <code className="bg-gradient-to-r from-[#4b3225] via-[#70563c] to-[#2b3350] bg-clip-text text-transparent">
                    {`SET 1
Solve the following question.
Only use of online compilers is permitted.
VS-Code or any similar in-built code editors are strictly prohibited.
Notepad can be used to keep track of code.

Question –
You're given an array of distinct positive integers, length ≤ 15.
Let’s call it arr.
For every unordered pair (i, j) such that:
• gcd(arr[i], arr[j]) == 1 (i.e., co-prime),
• And |i - j| == 1 (i.e., adjacent elements)
Add arr[i] + arr[j] to the total sum.
Return the final total.

Input: arr = [6, 7, 14, 9]
Output: 36

Explanation:
• (6, 7) → gcd = 1 → sum = 13
• (7, 14) → gcd = 7 → Not considered
• (14, 9) → gcd = 1 → sum = 23
Answer = 13 + 23 = 36


SET 2
Solve the following question.
Only use of online compilers is permitted.
VS-Code or any similar in-built code editors are strictly prohibited.
Notepad can be used to keep track of code.

Question –
You are given a sorted array that has been rotated clockwise k times. The array
was originally sorted in ascending order and contains no duplicate elements.
Your task is to determine the value of k, i.e., the number of times the array has
been rotated.

Input
A list of integer nums representing the rotated array.
(The array was originally sorted in ascending order.)

Output
An integer k representing the number of rotations performed on the original
sorted array.

Constraints
All elements in the array are distinct
Array size: 1 ≤ len(nums) ≤ 10⁵

Sample Input 1:
nums = [15, 18, 2, 3, 6, 12]
Sample Output 1:
2

Explanation:
The original sorted array was: [2, 3, 6, 12, 15, 18]
It was rotated 2 times to the right to become: [15, 18, 2, 3, 6, 12]

Sample Input 2:
nums = [1, 2, 3, 4, 5]
Sample Output 2:
0

Explanation:
The array is already sorted, so it has been rotated 0 times.`}
                  </code>
                </pre>
              </div>
            </div>
            <div className="w-full h-max flex flex-col items-center justify-center my-5">
              <div className="flex gap-4">
                <div
                  onClick={() => {
                    setShowModal(true);
                    setError("");
                    setPasscode("");
                  }}
                  className="relative w-fit h-20 p-1 rounded-lg bg-gradient-to-r from-[#4b3225] via-[#70563c] to-[#2b3350] transition-all duration-500 group cursor-pointer"
                >
                  <div className="group flex items-center justify-center gap-2 w-full h-full px-6 py-4 text-[1.6rem] text-white bg-black rounded-lg transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#4b52f2] group-hover:bg-transparent">
                    <FaArrowLeft className="transition-all duration-300 ease-in-out group-hover:-translate-x-2.5" />
                    Move Left
                  </div>
                </div>
                <div
                  onClick={() => {
                    setShowModal(true);
                    setError("");
                    setPasscode("");
                  }}
                  className="relative w-fit h-20 p-1 rounded-lg bg-gradient-to-r from-[#2b3350] via-[#70563c] to-[#4b3225] transition-all duration-500 group cursor-pointer"
                >
                  <div className="group flex items-center justify-center gap-2 w-full h-full px-6 py-4 text-[1.6rem] text-white bg-black rounded-lg transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#4b52f2] group-hover:bg-transparent">
                    Move Right
                    <FaArrowRight className="transition-all duration-300 ease-in-out group-hover:translate-x-2.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="relative p-2.5 w-[28rem] bg-gradient-to-r from-[#4b3225] via-[#70563c] to-[#2b3350] rounded-lg shadow-xl z-10"
          >
            <div className="bg-black p-6 rounded-lg flex flex-col items-center gap-6">
              <h1 className="text-2xl text-white">Enter Passcode</h1>
              <input
                type="password"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError("");
                }}
                className="w-full p-3 rounded bg-white/90 text-black outline-none"
                placeholder="Passcode"
              />
              {error && (
                <p className="text-red-500 text-sm font-medium">{error}</p>
              )}
              <button
                onClick={handlePasscodeSubmit}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4b3225] via-[#70563c] to-[#2b3350] text-white text-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#4b52f2]"
              >
                Submit
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
