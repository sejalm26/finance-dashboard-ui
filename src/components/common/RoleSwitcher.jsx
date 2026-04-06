import React from "react";
import { FaCaretDown } from "react-icons/fa";


const RoleSwitcher = ({ role, setRole }) => {
  return (
    <div className="relative">
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="appearance-none bg-linear-to-r from-[#5c8bf9] to-[#7a5cf3] backdrop-blur-md text-black font-bold px-5 text-md py-2 pr-10 rounded-full outline-none border border-white/10 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/30 transition cursor-pointer"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-black pointer-events-none">
        <FaCaretDown />
      </span>
    </div>
  );
};

export default RoleSwitcher;