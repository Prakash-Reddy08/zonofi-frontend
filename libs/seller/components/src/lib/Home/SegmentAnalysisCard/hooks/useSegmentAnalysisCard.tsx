import { SegmentAnalysisResponse } from '@zonofi/seller-rtk-store';

interface SegmentAnalysisCardHookProps {
  segmentData: SegmentAnalysisResponse;
}

export const useSegmentAnalysisCard = ({
  segmentData,
}: SegmentAnalysisCardHookProps) => {

  const data = segmentData?.data?.map((item) => {
    return {
      id: item?.id,  
      name : item?.name, 
      value: item?.currPercent ? Number(item?.currPercent) : 0
    };
  });
  return data;
};
