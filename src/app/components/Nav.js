"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

import { usePremium } from "@/context/PremiumContext";

import { GiHamburgerMenu } from "react-icons/gi";
import { usePathname } from "next/navigation";
import {
  BiHome,
  BiBook,
  BiBulb,
  BiSearch,
  BiCog,
  BiQuestionMark,
  BiX
} from "react-icons/bi";

import Modal from "./Modal";



export default function Nav() {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const [book, setBook] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openMenu,setOpenMenu] = useState(false);
  const { premium, setPremium, loaded } = usePremium();

  useEffect(() => {
    const fetchData = async () => {
      if (!search.trim()) {
        setBook([]);
        return;
      }

      try {
        const response = await axios.get(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${search}`,
        );

        setBook(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setBook([]);
      }
    };

    fetchData();
  }, [search]);

  const filteredBooks = book.filter((book) =>
    book.title?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <nav className="bg-[#ddebee] text-white py-4 px-2 border-black shrink-0 border-b">
      <div className="flex flex-col sm:flex-row items-center justify-between">
        <div className="text-xl font-bold">
          <Link href="/for-you">
            <img src="/logo.png" alt="Summarist Logo" className="h-8 w-auto" />
          </Link>
        </div>
        <div className="flex items-center">
        <div className="relative">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search books"
            className="rounded bg-[#032b41] text-white placeholder:text-[#ccc] border border-[#ccc] focus:outline-none focus:ring-2 focus:ring-blue-500 px-2 py-1"
          />

          {search && (
            <div className="absolute top-full left-0 w-full bg-white text-[#032b41] shadow-lg rounded z-50 mt-1 max-h-60 overflow-y-auto">
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  <Link
                    key={book.id}
                    href={`/Book/${book.id}`}
                    onClick={() => setSearch("")}
                    className="flex p-3 hover:bg-gray-300"
                  >
                    <img
                      src={book.imageLink}
                      className="w-12 h-16 object-cover rounded shrink-0"
                    />
                    <p className="ml-2 text-sm">{book.title}</p>
                  </Link>
                ))
              ) : (
                <p className="p-3 text-gray-500">No books found</p>
              )}
            </div>
          )}
        </div>
        <button className="flex mx-2 p-2 border sm:hidden text-black" onClick={() => setOpenMenu(!openMenu)}>
          { openMenu ? BiX(): GiHamburgerMenu()}
        </button>
        </div>
      </div>
      <div className={`${openMenu?"flex-col":"hidden"} justify-center items-center bg-[#ddebee] h-full shrink-0`}>
          <div className="flex-col w-full">
            <Link
              href="/for-you"
              className={`flex justify-center items-center hover:bg-[#99acb1] w-full p-2 ${
                usePathname === "/for-you" ? "border-l-4 border-green-500" : ""
              }`}
            >
              <BiHome className="text-[#032b41]" />
              <h1 className="text-m ml-1 font-bold text-[#032b41] flex justify-center">
                For You
              </h1>
            </Link>

            <Link
              href="/library"
              className={` justify-center flex items-center hover:bg-[#99acb1] w-full p-2 ${
                pathname === "/library" ? "border-l-4 border-green-500" : ""
              }`}
            >
              <BiBook className="text-[#032b41] " />
              <h1 className="text-sm font-bold text-[#032b41] flex ml-1 justify-center">
                My Library
              </h1>
            </Link>

            <button className="flex cursor-not-allowed hover:bg-[#99acb1] w-full p-2 justify-center">
              <BiBulb className="text-[#032b41] text-lg" />
              <h1 className="text-m font-bold  text-[#032b41] flex justify-center cursor-not-allowed">
                Highlights
              </h1>
            </button>

            <button className="cursor-not-allowed flex hover:bg-[#99acb1] w-full p-2 justify-center">
              <BiSearch className="text-[#032b41] text-lg" />
              <h1 className="text-m font-bold text-[#032b41] flex ml-1 justify-center cursor-not-allowed">
                Search
              </h1>
            </button>
          </div>

          <div className="">
            <Link
              href="/choose-plan"
              className="flex hover:bg-[#99acb1] w-full p-2 justify-center"
            >
              <h1 className="text-sm font-bold text-[#032b41] flex justify-center">
                Change Plans
              </h1>
            </Link>
            <Link
              href="/settings"
              className={`flex justify-center items-center hover:bg-[#99acb1] w-full p-2 ${
                pathname === "/settings" ? "border-l-4 border-green-500" : ""
              }`}
            >
              <BiCog className="text-[#032b41] text-xl" />
              <h1 className="text-m ml-1 font-bold text-[#032b41] flex justify-center">
                Settings
              </h1>
            </Link>

            <button className="cursor-not-allowed hover:bg-[#99acb1] flex items-center p-2 justify-center w-full">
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
    </nav>
  );
}
