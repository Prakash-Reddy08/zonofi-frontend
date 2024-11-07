import {
  SegmentAnalysisEnum,
  SegmentAnalysisResponse,
  SegmentDimension,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { useSegmentAnalysisCard } from './hooks/useSegmentAnalysisCard'; 
import { PieChart, Pie, Cell } from 'recharts';
import './SegmentAnalysisCard.scss'

interface SegmentAnalysisCardProps {
  segmentDimention: SegmentDimension;
  data: SegmentAnalysisResponse;
  isLoading: boolean;
  isError: boolean;
  fetchSegmentAnalysis: (
    segmentDimention: SegmentDimension,
    type: SegmentAnalysisEnum,
    drilldownBy?: {
      type: SegmentAnalysisEnum;
      id: string;
    }
  ) => void;
}

export const SegmentAnalysisCard: React.FC<SegmentAnalysisCardProps> = ({
  segmentDimention,
  fetchSegmentAnalysis,
  data,
  isLoading,
  isError,
}) => {
  const piechartData = useSegmentAnalysisCard({segmentData: data})


  const dummyData = [
    { name: 'Other', value: 4, id: '1' },
    { name: 'Oral Care', value: 18, id: '2' },
    { name: 'Hair Care', value: 14, id: '3' },
    { name: 'Ethical', value: 8, id: '4' },
    { name: 'Health Supplement', value: 6, id: '5' },
    { name: 'Food', value: 12,  id: '6' },
    { name: 'Digestives', value: 13, id: '7' },
    { name: 'Skin Care', value: 10, id: '8' },
    { name: 'Home Care', value: 7, id: '9' },
    { name: 'Cold & Cough', value: 6, id: '10' },
  ];

  const drillDownDummyData = [
    { name: 'BHIWAPURI MIRCHI POWDER', value: 4, id: '1' },
    { name: 'SHAHI CHEF HALDI POWDER', value: 18, id: '2' },
    { name: 'Mutton Masala', value: 14, id: '3' },
    { name: 'Mirchi Powder', value: 8, id: '4' },
    { name: 'Delux Haldi Powder 12g', value: 6, id: '5' },
    { name: 'Dhaniya Powder 15g', value: 12,  id: '6' },
    { name: 'Methi Patta 100g', value: 13, id: '7' },
    { name: 'Sufalam Mirchi Powder 5KG', value: 10, id: '8' },
    { name: 'Waigaon Haldi Powder 100g', value: 7, id: '9' },
    { name: 'Varhadi Meat Masala (BOX)', value: 6, id: '10' },
  ]
   
  const renderLabel = ({ x, y, name, percent, cx }) => {
    const percentage = (percent * 100).toFixed(0);
    const textAnchor = x > cx ? "start" : "end"; 
    const dx = x > cx ? 10 : -10; 
  
    return (
      <g transform={`translate(${x + dx}, ${y})`}>
        <text
          fill="#151515"
          fontFamily="Segoe-UI"
          fontSize={12}
          textAnchor={textAnchor}
        >
          {`${name} (${percentage}%)`}
        </text>
      </g>
    );
  };

  const colors = [
    '#5b0ce8', '#41825c', '#6acf9a', '#5DB884', '#855F1C', 
    '#F7D17C', '#F3AF3D', '#265277', '#6da8ff', '#0167ff'
  ];

  return (
    <div className='segment-analysis-card-root'>
       <div className='segment-analysis-card-header'>
         <PieChart width={400} height={400}>
          <Pie
            data={dummyData}
            dataKey="value"
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={90}
            fill="#151515"
            label={renderLabel} // Use the custom label formatter
          >
            {dummyData.map((entry, index) => (
              <Cell key={`cell-${index}`} stroke="none"  fill={colors[index % colors.length]} />
            ))}
          </Pie>
        </PieChart>
       </div>
    </div>
  );
};
