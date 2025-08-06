"use client";

import { easeInOut, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";

type Star = {
  top: string;
  left: string;
  size: string;
  animationDuration: string;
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
          <h3 className="mt-20 mb-10 text-7xl">You&apos;re out buddy, ciao!</h3>
        </div>
      </div>
    </>
  );
}
