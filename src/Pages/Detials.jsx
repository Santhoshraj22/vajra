import { ChevronRight } from "lucide-react";

const Details = () => {
  const incidentDepartments = [
    {
      id: 1,
      name: "Radiology",
      stats: { reported: 5, open: 8, downtime: "7 min 34 sec" },
      assets: [
        { id: 1, name: "CT Scan", code: "A001234", startDate: "21-08-2025", clearDate: "26-08-2025" },
        { id: 2, name: "X-Ray", code: "A001235", startDate: "22-08-2025", clearDate: "27-08-2025" },
        { id: 3, name: "MRI", code: "A001236", startDate: "23-08-2025", clearDate: "28-08-2025" },
        { id: 4, name: "Stretcher", code: "A001237", startDate: "20-08-2025", clearDate: "25-08-2025" },
      ],
    },
    {
        id: 1,
        name: "Dermatology",
        stats: { reported: 5, open: 8, downtime: "7 min 34 sec" },
        assets: [
          { id: 1, name: "CT Scan", code: "A001234", startDate: "21-08-2025", clearDate: "26-08-2025" },
          { id: 2, name: "X-Ray", code: "A001235", startDate: "22-08-2025", clearDate: "27-08-2025" },
          { id: 3, name: "MRI", code: "A001236", startDate: "23-08-2025", clearDate: "28-08-2025" },
          { id: 4, name: "Stretcher", code: "A001237", startDate: "20-08-2025", clearDate: "25-08-2025" },
        ],
      },
      {
        id: 1,
        name: "Gynacology",
        stats: { reported: 5, open: 8, downtime: "7 min 34 sec" },
        assets: [
          { id: 1, name: "CT Scan", code: "A001234", startDate: "21-08-2025", clearDate: "26-08-2025" },
          { id: 2, name: "X-Ray", code: "A001235", startDate: "22-08-2025", clearDate: "27-08-2025" },
          { id: 3, name: "MRI", code: "A001236", startDate: "23-08-2025", clearDate: "28-08-2025" },
          { id: 4, name: "Stretcher", code: "A001237", startDate: "20-08-2025", clearDate: "25-08-2025" },
        ],
      },
  ];

  const AssetCard = ({ asset }) => (
    <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-200 flex flex-col justify-between hover:shadow-xl transition duration-300 transform hover:-translate-y-1 min-w-[220px]">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-semibold text-gray-900">{asset.name}</h4>
        <ChevronRight className="w-5 h-5 text-gray-400" />
      </div>
      <div className="text-sm space-y-1 text-gray-700">
        <p><span className="font-semibold">Code:</span> {asset.code}</p>
        <p><span className="font-semibold">Start:</span> {asset.startDate}</p>
        <p><span className="font-semibold">Clear:</span> {asset.clearDate}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-10 mt-10">
      {incidentDepartments.map((dept) => (
        <div key={dept.id} className="space-y-4">
        
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center text-white">
            <div className="mb-3 md:mb-0">
              <h3 className="text-xl md:text-2xl font-bold">{dept.name}</h3>
            </div>
            <div className="flex flex-col md:flex-row gap-4 text-sm md:text-base">
              <p>Reported: <span className="font-semibold">{dept.stats.reported}</span></p>
              <p>Open: <span className="font-semibold">{dept.stats.open}</span></p>
              <p>Downtime: <span className="font-semibold">{dept.stats.downtime}</span></p>
            </div>
          </div>

        
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {dept.assets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Details;
