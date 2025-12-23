const InfoCard = ({ title, children }) => {
    return (
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between transition hover:shadow-md">
       
        <h4 className="font-semibold mb-2 text-sm sm:text-base text-slate-800">
          {title}
        </h4>
  
       
        <div className="text-xs sm:text-sm text-slate-700 space-y-1">
          {children}
        </div>
      </div>
    );
  };
  
  export default InfoCard;
  