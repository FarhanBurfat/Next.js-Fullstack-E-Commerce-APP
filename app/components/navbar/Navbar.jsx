"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    async function getProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    }

    getProducts();
  }, []);

  useEffect(() => {
    if (search === "") {
      setFiltered([]);
      return;
    }

    const result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    );

    setFiltered(result);
  }, [search, products]);

  return (
    <div className="flex justify-around items-center h-[40px] sm:h-[60px] drop-shadow-amber-400 w-full bg-gray-950">
      <div className="relative max-xl:hidden">
        <input
          // onClick={handleSearch}
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-4 w-[300px] bg-white rounded-[10px]"
        />

        <svg
          className="absolute border border-white w-[20px] h-[20px] top-[1px] left-[250px]"
          xmlns="http://www.w3.org/2000/svg"
          xmlspace="preserve"
          viewBox="0 0 101 101"
          id="search"
        >
          <path d="M63.3 59.9c3.8-4.6 6.2-10.5 6.2-17 0-14.6-11.9-26.5-26.5-26.5S16.5 28.3 16.5 42.9 28.4 69.4 43 69.4c6.4 0 12.4-2.3 17-6.2l20.6 20.6c.5.5 1.1.7 1.7.7.6 0 1.2-.2 1.7-.7.9-.9.9-2.5 0-3.4L63.3 59.9zm-20.4 4.7c-12 0-21.7-9.7-21.7-21.7s9.7-21.7 21.7-21.7 21.7 9.7 21.7 21.7-9.7 21.7-21.7 21.7z"></path>
        </svg>

        {filtered.length > 0 && (
          <div className="absolute z-6 top-[40px] w-[300px] bg-white rounded-md shadow-lg max-h-[300px] overflow-y-auto ">
            {filtered.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="flex items-center gap-3 p-2 hover:bg-gray-200 cursor-pointer">
                  <img
                    src={product.image}
                    className="w-[30px] h-[30px] object-contain"
                  />
                  <p className="text-[12px]">{product.title}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div>
        <h1 className="text-[30px] max-xl:text-[24px] drop-shadow-6xl p-2 cursor-pointer text-gray-300 border border-green-400">
          TechForge
        </h1>
      </div>

      <div className="flex max-xl:hidden border-white hover:border-b-4 cursor-pointer gap-8 justify-center items-center">
        <Link href="/dashboard">
          <h1 className="hover:border-t-4 border-white text-[20px] text-white max-xl:text-[16px]">
            Home
          </h1>
        </Link>

        <Link href="/products">
          <h1 className="hover:border-t-4 border-white text-[20px] text-white max-xl:text-[16px]">
            Products
          </h1>
        </Link>

        <h1 className="hover:border-t-4 border-white text-[20px] text-white max-xl:text-[16px]">
          Services
        </h1>
        <h1 className="hover:border-t-4 border-white text-[20px] text-white max-xl:text-[16px]">
          Contacts
        </h1>
      </div>

      <div className="xl:hidden ">
        <button className="border-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="15"
            height="10"
            viewBox="0 0 50 50"
            fill="white"
            stroke="white"
          >
            <path d="M 3 9 A 1.0001 1.0001 0 1 0 3 11 L 47 11 A 1.0001 1.0001 0 1 0 47 9 L 3 9 z M 3 24 A 1.0001 1.0001 0 1 0 3 26 L 47 26 A 1.0001 1.0001 0 1 0 47 24 L 3 24 z M 3 39 A 1.0001 1.0001 0 1 0 3 41 L 47 41 A 1.0001 1.0001 0 1 0 47 39 L 3 39 z"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
