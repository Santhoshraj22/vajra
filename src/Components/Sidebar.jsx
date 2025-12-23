import { useState } from "react";
import { MdDashboard } from "react-icons/md";
import { FaBox, FaUsers } from "react-icons/fa";
import { RiServiceFill } from "react-icons/ri";
import { HiDocumentReport } from "react-icons/hi";
import { AiFillAlert } from "react-icons/ai";
import { BiLogOut } from "react-icons/bi";
import { MdContactSupport } from "react-icons/md";
import { FiMenu, FiX } from "react-icons/fi";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <MdDashboard size={18} /> },
    { name: "Assets", icon: <FaBox size={16} /> },
    { name: "Incidents", icon: <AiFillAlert size={18} /> },
    { name: "Services", icon: <RiServiceFill size={18} /> },
    { name: "Request", icon: <HiDocumentReport size={18} /> },
    { name: "Users", icon: <FaUsers size={18} /> },
    { name: "Reports", icon: <HiDocumentReport size={18} /> },
    {
      name: "Contact Us",
      icon: <MdContactSupport size={18} />,
      bgColor: "bg-yellow-300",
      textColor: "text-black",
      hoverColor: "hover:bg-yellow-400",
    },
    {
      name: "Log Out",
      icon: <BiLogOut size={18} />,
      bgColor: "bg-red-600",
      textColor: "text-white",
      hoverColor: "hover:bg-red-700",
    },
  ];

  return (
    <>
    
      <div className="sm:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-blue-600 text-white rounded-md shadow-md"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

     
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-[#0f172a] text-white p-6 flex flex-col
          transition-transform duration-300 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0 sm:relative sm:h-auto
        `}
      >
        
        <h1 className="text-2xl font-bold mb-10">Vajra</h1>

       
        <ul className="space-y-4 text-sm flex-1">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={`
                flex items-center gap-3 px-4 py-2 rounded cursor-pointer transition
                ${item.bgColor ? item.bgColor : "hover:bg-slate-700"}
                ${item.hoverColor ? item.hoverColor : ""}
                ${item.textColor ? item.textColor : "text-slate-200"}
              `}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </aside>

      
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="sm:hidden fixed inset-0 bg-black opacity-30 z-30"
        />
      )}
    </>
  );
};

export default Sidebar;
