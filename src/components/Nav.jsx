import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="w-full flex items-center justify-between py-4 px-8 md:justify-around shadow-2xl bg-zinc-600">
      <Link to={"/"} className="font-medium font-serif border-b">CancerCare</Link>
      <Link to={"/contact"} className="font-medium font-serif border-b">Contact us</Link>
    </div>
  );
};

export default Nav;
