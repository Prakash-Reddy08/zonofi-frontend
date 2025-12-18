import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  AssignDivisionModal,
  CFACard,
  NetworkStatus,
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
  const workspace = useAppSelector(getWorkspace);
  const searchedKey = useAppSelector(getSearchKey) ?? '';

  const [fetchCFAsList, fetchCFAsListResponse] = useLazyGetCfaListQuery();

  const [showSearch, setShowSearch] = useState(false);
  const [cfasData, setCfasData] = useState<CfaData[]>([]);
  const [selectedCfa, setSelectedCfa] = useState<{
    id: string;
    cfa: string;
  } | null>(null);
  const [showDivisionModal, setShowDivisionModal] = useState(false);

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

  const onCfaSelect = (cfa: CfaData) => {
    setSelectedCfa((prev) =>
      prev?.id === cfa.id
        ? null
        : {
            id: cfa.id,
            cfa: cfa.supplierName,
          }
    );
  };

  const onEditPress = (cfa: CfaData) => {
    setSelectedCfa({
      id: cfa.id,
      cfa: cfa.supplierName,
    });
    setShowDivisionModal(true);
  };

  return (
    <>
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
        showSteps={true}
        stepsProps={{ currentStep: 2 }}
      >
        <div className="cfas-list__container">
          {cfasData.map((cfa) => {
            const isSelected = selectedCfa?.id === cfa?.id;
            const isAnySelected = selectedCfa !== null;

            return (
              <CFACard
                key={cfa.id}
                data={cfa}
                onCfaSelect={onCfaSelect}
                onAssignDivisions={() => setShowDivisionModal(true)}
                isDisabled={isAnySelected && !isSelected}
                isSelected={isSelected}
                onEditPress={onEditPress}
              />
            );
          })}
        </div>
      </ScreenWrapper>
      <AssignDivisionModal
        open={showDivisionModal}
        onClose={() => {
          setShowDivisionModal(false);
          setSelectedCfa(null);
        }}
        selectedCfa={selectedCfa}
      />
    </>
  );
};
