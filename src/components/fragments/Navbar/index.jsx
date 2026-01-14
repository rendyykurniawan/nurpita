import { useState } from "react";
import { Link } from "react-router-dom";
import Drawer from "../Drawer";
import "../style/navbar.css";
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDrawer = () => setIsOpen(!isOpen);
  const closeDrawer = () => setIsOpen(false);
  return (
    <div className="navbar">
      <div className="menu-container flex justify-center items-center flex-col gap-18">
        <div className="menu-icon flex relative">
          <MenuIcon onClick={toggleDrawer}/>
          <Drawer isOpen={isOpen} onClose={closeDrawer} className="z-50 absolute"/>
        </div>
        <div className="menu flex gap-10 mt-10 rounded-full p-2 shadow text-slate-800">
          <a
            href="/"
            className="hover:text-gray-700 hover:rounded-full hover:bg-slate-100 px-2 rounded-sm"
          >
            <img src="image/NS.svg"/>
          </a>
          <a
            href="#work"
            className="hover:text-gray-700 hover:rounded-full hover:bg-slate-100 px-2 rounded-sm"
          >
            {/* <img src="image/img-work.svg" alt="" /> */}
            <p>Work</p>
          </a>
          <a
            href="#workExperience"
            className="hover:text-gray-700 hover:rounded-full hover:bg-slate-100 px-2 rounded-sm flex gap-1.5 items-center"
          >
            <img src="image/emoji-1.png" alt="" className="h-5" />
            <p>Experiments</p>
          </a>
          <a
            href="#about"
            className="hover:text-gray-700 hover:bg-slate-100 px-2 rounded-full flex gap-1.5 items-center"
          >
            <img src="image/ellipse1.svg" alt="" className="h-5" />
            <p>About Me</p>
          </a>
        </div>
        
      </div>
    </div>
  );
};
export default Navbar;
