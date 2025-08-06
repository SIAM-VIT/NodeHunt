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
    if (passcode.toLowerCase() === "pogu8") {
      window.location.href = "https://nodehunt-gnah.vercel.app"; // replace with URL for pogu2
    } else if (passcode.toLowerCase() === "out") {
      window.location.href = "https://nodehunt-out.vercel.app"; // replace with URL for pogu3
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
Debug the following code to make it run without any errors, and return the
exact expected output.
Participants can only use Notepad to solve this.
Use of any online or in-built compilers is strictly prohibited.

Bugged Code –
The following function attempts to compute the next lexicographical
permutation of a list of integers nums in-place (modifying the list without
returning anything). If the list is already in its last permutation (sorted in
descending order), it should reset to the first permutation (sorted in ascending
order).

def nextPermutation(nums: List[int]) -> None:
    n = len(nums)
    if n < 2:
        return
    pivot = n - 2
    while pivot >= 0 and nums[pivot] >= nums[pivot + 1]:
        pivot -= 1
    if pivot <= 0:
        nums.reverse()
        return
    successor = n - 1
    while nums[successor] <= nums[pivot]:
        successor -= 1
    nums[pivot], nums[successor] = nums[successor], nums[pivot]
    l = pivot
    r = n - 1
    while l < r:
        nums[l], nums[r] = nums[r], nums[l]
        l += 1
        r -= 1


SET 2
Debug the following code to make it run without any errors, and return the
exact expected output.
Participants can only use Notepad to solve this.
Use of any online or in-built compilers is strictly prohibited.

Bugged Code –
This function attempts to find the maximum length subarray from a list of
temperatures such that the average temperature is less than a given threshold
k. It seems to allow skipping one element to potentially lower the average.

def max_subarray_below_avg(temperatures, k):
    n = len(temperatures)
    max_len = 0
    for start in range(n):
        total = 0
        max_temp = float('-inf')
        skipped = false
        for end in range(start, n):
            total += temperatures[start]
            max_temp = min(max_temp, temperatures[end])
            length = end - start + 1
            avg = total % length
            if avg > k and not skipped:
                total = max_temp
                skipped = True
                length += 1
                avg = total / length if length > 0 elif float('inf')
            if avg < k:
                max_len = max(max_len, length)
    return max_len`}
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
