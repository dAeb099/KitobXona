import React, { useEffect, useState } from "react";
import { books } from "../data/books";

const Books = () => {
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    setFiltered(books.filter((book) => book.title.toLowerCase().includes(search)));
  }, [search]);

  return (
    <div className="flex flex-col justify-start p-10 gap-5">
      <h1 className="text-5xl font-bold">Kitoblar</h1>
      <input
        type="search"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        className="bg-gray-200 w-125 px-5 py-2 rounded-xl"
        placeholder="Kitoblarni topish..."
      />
      <div className="flex flex-wrap gap-5">
        {search
          ? filtered.map((book, index) => (
              <div
                className="flex flex-col items-start w-100 bg-gray-200 p-4 rounded-xl gap-3"
                key={index}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-2xl">{book.title}</h3>
                </div>
                <p className="text-purple-900 font-bold bg-purple-300 px-3 rounded-xl">
                  {book?.category}
                </p>
                <p className="font-bold text-green-600">
                  {book?.price.toLocaleString()} so'm
                </p>
                <p className="font-bold text-yellow-500">⭐ {book?.rating}</p>
              </div>
            ))
          : books.map((book, index) => (
              <div
                className="flex flex-col items-start w-100 bg-gray-200 p-4 rounded-xl gap-3"
                key={index}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-2xl">{book.title}</h3>
                </div>
                <p className="text-purple-900 font-bold bg-purple-300 px-3 rounded-xl">
                  {book?.category}
                </p>
                <p className="font-bold text-green-600">
                  {book?.price.toLocaleString()} so'm
                </p>
                <p className="font-bold text-yellow-500">⭐ {book?.rating}</p>
              </div>
            ))}
      </div>
    </div>
  );
};

export default Books;
