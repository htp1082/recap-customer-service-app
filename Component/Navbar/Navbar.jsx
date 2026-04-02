import React from "react";
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 w-[1400px] mx-auto">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">CS — Ticket System</a>
        </div>
        <div className="flex-none">
             <ul className="flex items-center justify-between gap-5">
                <li><a href="#">Home</a></li>
                <li><a href="#">Faq</a></li>
                <li><a href="#">Changelog</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Download</a></li>
                <li><a href="#">Contact</a></li>
                <button className="btn ticket-btn"><span className="font-bold text-2xl">+</span>Ticket</button>
             </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
