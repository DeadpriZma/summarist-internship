"use client";

import Link from "next/link";
import { usePremium } from "@/context/PremiumContext";
import Modal from "./Modal";
import { useState } from "react";



import {
  BiHome,
  BiBook,
  BiBulb,
  BiQuestionMark,
  BiSearch,
  BiCog,
} from "react-icons/bi";

import { usePathname } from "next/navigation";

export default function SideBar() {
  const { premium, setPremium, loaded } = usePremium();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="hidden sm:flex bg-[#ddebee] py-4 px-2 h-full  flex-col justify-between w-30 shrink-0">
      <div>
        <Link
          href="/for-you"
          className={`flex items-center hover:bg-[#99acb1] w-full p-2 ${
            pathname === "/for-you" ? "border-l-4 border-green-500" : ""
          }`}
        >
          <BiHome className="text-[#032b41]" />
          <h1 className="text-m ml-1 font-bold text-[#032b41] flex justify-center">
            For You
          </h1>
        </Link>

        <Link
          href="/library"
          className={`flex items-center hover:bg-[#99acb1] w-full p-2 ${
            pathname === "/library" ? "border-l-4 border-green-500" : ""
          }`}
        >
          <BiBook className="text-[#032b41] " />
          <h1 className="text-sm font-bold text-[#032b41] flex ml-1 justify-center">
            My Library
          </h1>
        </Link>

        <button className="flex cursor-not-allowed hover:bg-[#99acb1] w-full p-2">
          <BiBulb className="text-[#032b41] text-lg" />
          <h1 className="text-m font-bold  text-[#032b41] flex justify-center cursor-not-allowed">
            Highlights
          </h1>
        </button>

        <button className="cursor-not-allowed flex hover:bg-[#99acb1] w-full p-2">
          <BiSearch className="text-[#032b41] text-lg" />
          <h1 className="text-m font-bold text-[#032b41] flex ml-1 justify-center cursor-not-allowed">
            Search
          </h1>
        </button>
      </div>

      <div>
        <Link
          href="/choose-plan"
          className="flex hover:bg-[#99acb1] w-full p-2"
        >
          <h1 className="text-sm font-bold text-[#032b41] flex justify-center">
            Change Plans
          </h1>
        </Link>
        <Link href="/settings" className={`flex items-center hover:bg-[#99acb1] w-full p-2 ${
            pathname === "/settings" ? "border-l-4 border-green-500" : ""
          }`}>
          <BiCog className="text-[#032b41] text-xl" />
          <h1 className="text-m ml-1 font-bold text-[#032b41] flex justify-center">
            Settings
          </h1>
        </Link>

        <button className="cursor-not-allowed hover:bg-[#99acb1] flex items-center p-2">
          <BiQuestionMark className="text-[#032b41] text-xl" />
          <h1 className="text-sm font-bold text-[#032b41] flex justify-center cursor-not-allowed">
            Help & Support
          </h1>
        </button>

        {loaded &&
          (premium ? (
            <button
              onClick={() => setPremium(false)}
              className="block hover:bg-[#99acb1] w-full p-2"
            >
              <h1 className="text-m font-bold text-[#032b41] flex justify-center">
                Logout
              </h1>
            </button>
          ) : (
            <button
              onClick={() => setIsModalOpen(true)}
              className="block hover:bg-[#99acb1] w-full p-2 cursor-pointer"
            >
              <h1 className="text-m font-bold text-[#032b41] flex justify-center">
                Login
              </h1>
            </button>
          ))}
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
