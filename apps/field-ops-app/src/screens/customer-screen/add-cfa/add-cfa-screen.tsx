import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  HeaderWithSteps,
  NetworkStatus,
  useNetworkContext,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import './add-cfa-screen.scss';
import {
  CfaData,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCfaListQuery,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const AddCfaScreen: React.FC = () => {
  const navigate = useNavigate();
  const { networkStatus } = useNetworkContext();
  const workspace = useAppSelector(getWorkspace);
  const searchedKey = useAppSelector(getSearchKey) ?? '';

  const [fetchCFAsList, fetchCFAsListResponse] = useLazyGetCfaListQuery();

  const [showSearch, setShowSearch] = useState(false);
  const [cfasData, setCfasData] = useState<CfaData[]>([]);

  useEffect(() => {
    if (workspace?.id) {
      fetchCFAsList({
        workspaceId: workspace?.id,
        ...(searchedKey?.length > 2 && { searchKey: searchedKey }),
      });
    }
  }, [searchedKey]);

  useEffect(() => {
    if (fetchCFAsListResponse.isSuccess && fetchCFAsListResponse.data?.cfas) {
      setCfasData(fetchCFAsListResponse.data.cfas);
    }
  }, [fetchCFAsListResponse]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Add CFA',
        subtitle: workspace?.spaceName || '-',
        leftIcon: {
          onPress: () => navigate(-1),
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
        ],
        search: {
          enabled: showSearch,
          placeholderText: 'Search for CFAs',
          onSearchAction: () => {
            setShowSearch(false);
          },
        },
      }}
    >
      <HeaderWithSteps currentStep={2} />
      <div></div>
    </ScreenWrapper>
  );
};
