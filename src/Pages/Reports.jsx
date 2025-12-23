import TopHeader from "../Components/TopHeader";
import AssetPieChart from "../Components/AssetPieChart";
import WorkBarChart from "../Components/WorkBarChart";
import InfoCard from "../Components/InfoCard";
import HorizontalStackedChart from "../Components/HorizontalStackedChart";
import Detials from "../Pages/Detials"; 

const Reports = () => {
 
  const workOrdersData = [
    { name: "Neonatal intensive care unit", Open: 5, Closed: 10 },
    { name: "Radiology", Open: 3, Closed: 12 },
    { name: "Nurshing Department", Open: 6, Closed: 8 },
    { name: "Trauma and Emergency care", Open: 2, Closed: 15 },
    { name: "Onacalogy", Open: 2, Closed: 15 }
  ];

  const incidentData = [
    { name: "Neonatal intensive care unit", Open: 5, Closed: 10 },
    { name: "Radiology", Open: 3, Closed: 12 },
    { name: "Nurshing Department", Open: 6, Closed: 8 },
    { name: "Trauma and Emergency care", Open: 2, Closed: 15 },
    { name: "Onacalogy", Open: 2, Closed: 15 },
  ];

  return (
    <div className="flex-1 bg-slate-100 p-6 min-h-screen gap-5">
      <TopHeader />

     
      <div className="bg-gradient-to-r from-[#0b3a82] to-[#0f4aa8] text-white p-6 rounded-2xl mb-6 shadow-sm">
        <h3 className="font-semibold text-lg">
          Sri Siddhartha Institute of Medical Science
        </h3>
        <p className="text-sm mt-1 opacity-90">📍 Vijayanagar</p>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <AssetPieChart />
        <WorkBarChart />
        <div className="bg-pink-500 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <p className="text-sm opacity-90"> <b>Total Assets </b></p>
          <h2 className="text-4xl font-bold mt-4">200</h2>
          <p className="text-xs opacity-80 mt-2">All registered medical assets</p>
        </div>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <InfoCard title="Check Outs">
          <div className="space-y-1 text-sm text-slate-700">
            <p>Checked In: <span className="font-semibold">0</span></p>
            <p>Checked Out: <span className="font-semibold">25</span></p>
          </div>
        </InfoCard>

        <InfoCard title="Incidents">
          <div className="space-y-1 text-sm text-slate-700">
            <p>Incidents: <span className="font-semibold">22</span></p>
            <p>Total Downtime: <span className="font-semibold">19</span></p>
            <p>Closed: <span className="font-semibold">3</span></p>
            <p>Open: <span className="font-semibold">3</span></p>
            <p>Budget Spend: <span className="text-green-600 font-semibold mt-2">₹ 3,00,000</span></p>
          </div>
        </InfoCard>

        <InfoCard title="Work Orders">
          <div className="space-y-1 text-sm text-slate-700">
            <p>Requested: <span className="font-semibold">17</span></p>
            <p>Closed: <span className="font-semibold">14</span></p>
            <p>Open: <span className="font-semibold">3</span></p>
            <p>Budget Spend: <span className="text-green-600 font-semibold mt-2">₹ 3,00,000</span></p>
          </div>
        </InfoCard>
      </div>

     
      <div className="space-y-6">
        <HorizontalStackedChart
          title="Monthly Work Orders"
          data={workOrdersData}
          openColor="#0b3a82"
          closedColor="#0f4aa8"
          xLabel="Total Number of Work Orders"
        />

        <HorizontalStackedChart
          title="Monthly Incidents"
          data={incidentData}
          openColor="#f97316"
          closedColor="#84cc16"
          xLabel="Total Number of Incidents"
        />
      </div>

     
      <div className="mt-10">
        <Detials />
      </div>
    </div>
  );
};

export default Reports;
