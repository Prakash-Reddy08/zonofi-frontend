import React, { useEffect, useMemo, useState } from 'react';
import {
  getWorkspaceId,
  getUserData,
  useAppSelector,
  BusinessMetricsEnum,
  useLazyGetKpiListQuery,
  useModifyKpisMutation,
  useGetKpiDetailsMutation,
  KpiDetailsResponse,
  UserKpis,
} from '@zonofi/seller-rtk-store';
import { SelectedReportDate } from '@zonofi/shared';
import moment from 'moment';
import moment from 'moment';

interface ZoAiCockpitHookProps {
  selectedDate: SelectedReportDate;
  compare: boolean;
}

export const useZoAiCockpit = ({
  selectedDate,
  compare,
}: ZoAiCockpitHookProps) => {
  const [fetchKpiList, kpiListResponse] = useLazyGetKpiListQuery();
  const [modifyKpi, modifyKpiResponse] = useModifyKpisMutation();
  const [fetchKpiDetails, kpiDetailsResponse] = useGetKpiDetailsMutation();
  const [kpiDetailsData, setKpiDetailsData] = useState<KpiDetailsResponse[]>(
    []
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserData).id;
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetchKpiList({
      userId,
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  const modifyKpiList = (kpitList: UserKpis[]) => {
    modifyKpi({
      userId,
      sellerWorkspaceId: workspaceId,
      body: {
        user_kpis: kpitList,
      },
    });
  };

  const response = useMemo(async () => {
    const getKpiDetails = async (kpiId: string) => {
      const data = await fetchKpiDetails({
        sellerWorkspaceId: workspaceId,
        body: {
          kpi_id: kpiId,
          startDate: moment(selectedDate?.dateTime?.startDate)
            .format('YYYY-MM-DD')
            .toString(),
          endDate: moment(selectedDate?.dateTime?.endDate)
            .format('YYYY-MM-DD')
            .toString(),
          isCompare: compare,
        },
      })
        .unwrap()
        .then((x) => {
          return x;
        })
        .catch((e) => '-');
      return undefined;
    };

    if (kpiListResponse?.isSuccess && kpiListResponse?.data) {
      const kpiListData: Promise<KpiDetailsResponse>[] =
        kpiListResponse?.data?.user_kpis?.map(async (x) => {
          const data = await getKpiDetails(x?.kpi_id);
          return data;
        });
      const resolvedData = await Promise.all(kpiListData);
      setIsLoading(false);
      return resolvedData;
    } else {
      if (kpiListResponse?.isError || kpiDetailsResponse?.isError) {
        setIsLoading(false);
      }
      return [];
    }
  }, [kpiListResponse]);

  useEffect(() => {
    response.then((resolvedData) => {
      setKpiDetailsData(resolvedData);
    });
  }, [response]);

  return {
    kpiDetailsList: kpiDetailsData,
    kpiList: kpiListResponse?.data?.user_kpis,
    modifyKpiList,
    isKpiLoading: isLoading,
  };
};
