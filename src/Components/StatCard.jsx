const StatCard = ({ title, value, color }) => {
    return (
      <div className={`p-4 sm:p-6 md:p-8 rounded-3xl text-white ${color} flex flex-col justify-between shadow-sm hover:shadow-md transition`}>
       
        <p className="text-xs sm:text-sm md:text-base">{title}</p>
        
       
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">{value}</h3>
      </div>
    );
  };
  
  export default StatCard;
  