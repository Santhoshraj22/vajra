import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
  } from "recharts";
  import { useEffect, useState } from "react";
  
  const HorizontalStackedChart = ({
    title,
    data,
    openColor,
    closedColor,
    xLabel,
  }) => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
    
    useEffect(() => {
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);
  
    
    const isMobile = windowWidth < 640; 
    const yAxisWidth = isMobile ? 100 : 140;
    const fontSize = isMobile ? 10 : 12;
    const margin = isMobile
      ? { top: 10, right: 10, left: 30, bottom: 30 }
      : { top: 10, right: 20, left: 40, bottom: 20 };
  
    return (
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 w-full overflow-x-auto">
        
       
        <h3 className="text-sm sm:text-base font-semibold text-slate-800 mb-4 truncate">
          {title}
        </h3>
  
        
        <div className={`h-[260px] min-w-[300px] sm:min-w-full`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={data} margin={margin}>
              <XAxis
                type="number"
                tick={{ fontSize }}
                label={{
                  value: xLabel,
                  position: "insideBottom",
                  offset: -10,
                  fontSize,
                }}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize }}
                width={yAxisWidth}
              />
              <Tooltip />
              <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize }} />
              <Bar dataKey="Open" stackId="a" fill={openColor} radius={[6, 0, 0, 6]} />
              <Bar dataKey="Closed" stackId="a" fill={closedColor} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };
  
  export default HorizontalStackedChart;
  