import { FiArrowLeft, FiChevronDown } from "react-icons/fi";
import { HiOutlineBell, HiOutlineCalendar } from "react-icons/hi";
import { MdOutlineGridView } from "react-icons/md";

const Header = () => {
  return (
    <header className="bg-white px-4 sm:px-6 py-4 rounded-2xl shadow-sm border border-slate-200 mb-6">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="p-2 rounded-full hover:bg-slate-100">
            <FiArrowLeft size={18} />
          </button>

          <h2 className="text-base sm:text-lg font-semibold text-slate-800 truncate">
            Reports / <span className="text-blue-600">Bio Medical</span>
          </h2>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-start sm:justify-end">
          
          <span className="flex items-center gap-2 px-2 sm:px-3 py-1 text-xs sm:text-sm
                           bg-slate-100 rounded-full font-medium truncate">
            <span className="bg-slate-800 text-white px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs">
              NB
            </span>
            Non Bio Medical
          </span>

          <button className="flex items-center gap-1 sm:gap-2 border px-2 sm:px-3 py-1 sm:py-2
                             rounded-lg text-xs sm:text-sm hover:bg-slate-50 truncate">
            Vijayanagar <FiChevronDown />
          </button>

          <MdOutlineGridView size={18} className="cursor-pointer" />
          <HiOutlineBell size={18} className="cursor-pointer" />

         
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-slate-800 text-white rounded-full
                          flex items-center justify-center text-xs sm:text-sm font-semibold">
            A
          </div>
        </div>
      </div>

     
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-3 sm:gap-0">

       
        <div className="text-base sm:text-lg font-semibold text-slate-700">
          Vajra
        </div>

      
        <h3 className="text-base sm:text-lg font-semibold text-slate-800">
          Monthly Report
        </h3>

      
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
          <button className="flex items-center gap-1 sm:gap-2 border px-3 py-1 sm:px-4 sm:py-2
                             rounded-full text-xs sm:text-sm hover:bg-slate-50 truncate">
            <HiOutlineCalendar />
            June 2025
          </button>

          <button className="bg-blue-600 hover:bg-blue-700 text-white
                             px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium truncate">
            Download PDF
          </button>
        </div>
      </div>

    </header>
  );
};

export default Header;
