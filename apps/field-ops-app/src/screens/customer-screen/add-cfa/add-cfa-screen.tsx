import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  AssignDivisionModal,
  CFACard,
  CommonButton,
  NetworkStatus,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import './add-cfa-screen.scss';
import {
  CfaData,
  clearCfaDivisions,
  clearSelectedCfas,
  dispatch,
  getDivisionsByCfaId,
  getSearchKey,
  getSelectedCfas,
  getWorkspace,
  SelectedCfa,
  updateSelectedCfa,
  useAppSelector,
  useLazyGetCfaListQuery,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const AddCfaScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const selectedCfas = useAppSelector(getSelectedCfas);
  const [showSearch, setShowSearch] = useState(false);
  const [cfasData, setCfasData] = useState<CfaData[]>([]);
  const [showDivisionModal, setShowDivisionModal] = useState(false);
  const [currentSelectedCfa, setCurrentSelectedCfa] = useState<
    SelectedCfa | undefined
  >();

  const [fetchCFAsList, fetchCFAsListResponse] = useLazyGetCfaListQuery();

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
    dispatch(
      updateSelectedCfa({
        id: cfa.id,
        cfaName: cfa.supplierName,
      })
    );
  };

  const onEditOrAssignPress = (cfa: CfaData) => {
    setCurrentSelectedCfa({
      id: cfa.id,
      cfaName: cfa.supplierName,
    });
    setShowDivisionModal(true);
  };

  const assignedCfaCount = useAppSelector((state) =>
    selectedCfas.reduce((count, cfa) => {
      const divisions = getDivisionsByCfaId(state, cfa.id);
      return divisions && divisions.length > 0 ? count + 1 : count;
    }, 0)
  );

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Add CFA',
          subtitle: workspace?.spaceName || '-',
          leftIcon: {
            onPress: () => {
              navigate(-1);
              dispatch(clearCfaDivisions());
              dispatch(clearSelectedCfas());
            },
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
            return (
              <CFACard
                key={cfa.id}
                data={cfa}
                onCfaSelect={onCfaSelect}
                onAssignDivisions={onEditOrAssignPress}
                onEditPress={onEditOrAssignPress}
              />
            );
          })}
        </div>
        {assignedCfaCount > 0 && (
          <div className="bottom-button--container">
            <CommonButton
              text={`Assign ${assignedCfaCount} CFA`}
              onPress={() => {}}
              buttonStyle="bottom-button--container-view"
            />
          </div>
        )}
      </ScreenWrapper>
      <AssignDivisionModal
        open={showDivisionModal}
        onClose={() => setShowDivisionModal(false)}
        currentSelectedCfa={currentSelectedCfa}
      />
    </>
  );
};
