import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }} className="flex gap-5 py-5 bg-(--c1)"
      >
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          required
          className="w-full p-5 border-2 m-6 rounded outline-none  text-2xl"
          type="text"
          placeholder="Search anything..."
        />
        <button className="active:scale-95 p-5 border-2 m-6 rounded text-2xl">Search</button>
      </form>
    </div>
  );
};

export default SearchBar;
