import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="min-w-screen overflow-hidden py-4 bg-zinc-600 flex items-center justify-center shadow-2xl">
      <footer className="flex items-center gap-2">
        <small>
          Built for internship assessment • ©{new Date().getFullYear()}
        </small>
        <small className="text-white ">
          <Link to="https://www.linkedin.com/in/suraj-kumar-5b48b9254/">
            @suraj kumar
          </Link>
        </small>
      </footer>
    </div>
  );
};

export default Footer;
