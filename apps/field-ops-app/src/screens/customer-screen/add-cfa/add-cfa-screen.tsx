import React from 'react';
import { ScreenWrapper } from '../../layout';
import {
  AssignDivisionModal,
  CFACard,
  CommonButton,
  ListSkeleton,
  NetworkStatus,
  useAddCFAs,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import './add-cfa-screen.scss';

export const AddCfaScreen: React.FC = () => {
  const {
    cfasData,
    showSearch,
    showDivisionModal,
    currentSelectedCfa,
    onCfaSelect,
    onEditOrAssignPress,
    onAssignCfaPress,
    setShowSearch,
    setShowDivisionModal,
    isAddCustomerloading,
    assignedCfaCount,
    customerName,
    onBackPress,
    isLoading,
  } = useAddCFAs();

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Add CFA',
          subtitle: customerName || '-',
          leftIcon: {
            onPress: onBackPress,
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
            onSearchAction: () => setShowSearch(false),
          },
        }}
        showSteps
        stepsProps={{ currentStep: 2 }}
      >
        <div className="add-cfa-screen">
          {isLoading ? (
            <ListSkeleton height={60} />
          ) : (
            <div className="cfas-list__container">
              {cfasData.map((cfa) => (
                <CFACard
                  key={cfa.id}
                  data={cfa}
                  onCfaSelect={onCfaSelect}
                  onAssignDivisions={onEditOrAssignPress}
                  onEditPress={onEditOrAssignPress}
                />
              ))}
            </div>
          )}
          {assignedCfaCount > 0 && (
            <div className="bottom-button--container">
              <CommonButton
                text={`Assign ${assignedCfaCount} CFA`}
                onPress={onAssignCfaPress}
                buttonStyle="bottom-button--container-view"
                spinnerColor="white"
                spinnerSize={20}
                loading={isAddCustomerloading}
              />
            </div>
          )}
        </div>
      </ScreenWrapper>
      <AssignDivisionModal
        open={showDivisionModal}
        onClose={() => setShowDivisionModal(false)}
        currentSelectedCfa={currentSelectedCfa}
      />
    </>
  );
};
