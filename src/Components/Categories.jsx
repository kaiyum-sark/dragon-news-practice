import React, { use } from "react";
import { NavLink } from "react-router";
const categoryPromise = fetch("./categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoryPromise);
  return (
    <div>
      <h2 className="font-semibold">All Categories ({categories.length})</h2>
      <div className="grid grid-cols-1 mt-5 gap-3">
        {categories.map((cat) => (
          <NavLink
            key={cat.id}
            className={`btn bg-base-100 border-none hover:bg-base-200 shadow-none `}
            to={`/category/${cat.id}`}
          >
            {cat.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
