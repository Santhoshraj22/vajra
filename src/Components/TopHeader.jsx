const TopHeader = () => {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        
      
        <h2 className="text-lg sm:text-xl font-semibold">
          Reports / <span className="text-blue-600">Bio Medical</span>
        </h2>
  
       
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
          <select className="border rounded px-3 py-2 text-sm w-full sm:w-auto">
            <option>June 2025</option>
          </select>
  
          <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm w-full sm:w-auto">
            Download PDF
          </button>
        </div>
        
      </div>
    );
  };
  
  export default TopHeader;
  