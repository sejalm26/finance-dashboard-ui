import React, { useState } from 'react'
import { FaSearch} from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { MdAccountCircle } from "react-icons/md";
import RoleSwitcher from "../common/RoleSwitcher";




const Header = ({role, setRole}) => {

    const [showSearch, setShowSearch] = useState(false)

  return (
    <>
        <nav className='text-white flex flex-col md:flex-row justify-between items-start md:items-center px-4 md:px-7 py-4 max-w-7xl mx-auto gap-4'>
  
  <div className='flex flex-col gap-1'>
    <h1 className='text-2xl md:text-3xl font-bold'>My Dashboard</h1>
    <p className='text-xs md:text-sm text-gray-400'>
      Track, analyse and take control of your finances
    </p>
  </div>

  <div className='flex flex-wrap md:flex-nowrap gap-4 md:gap-6 items-center w-full md:w-auto justify-between md:justify-end'>
    
    <div className='flex items-center gap-2'>
      {showSearch && (
        <input
          className='bg-white px-3 py-1.5 md:px-4 md:py-2 w-32 md:w-48 text-xs md:text-sm rounded-3xl outline-0 text-black'
          type="search"
        />
      )}
      <FaSearch
        onClick={() => setShowSearch(!showSearch)}
        className='text-lg md:text-xl cursor-pointer hover:text-neutral-400 transition'
      />
    </div>

    <IoMdNotifications className='text-2xl md:text-3xl cursor-pointer hover:text-neutral-400 transition' />

    <RoleSwitcher role={role} setRole={setRole} />

    <MdAccountCircle className='text-2xl md:text-3xl cursor-pointer hover:text-neutral-400 transition' />
  </div>
</nav>
    </>
  )
}

export default Header
