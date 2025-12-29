import React from 'react';
import { TreeFilterOption, TreeFilterKeys } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';
import {
  CommonButton,
  ListSkeleton,
  NetworkStatus,
  TreeFilterItem,
  useAssignRoutes,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import './assign-routes-screen.scss';

export const AssignRoutesScreen: React.FC = () => {
  const {
    routesData,
    isPageLoading,
    showSearch,
    setShowSearch,
    handleAssignRouteById,
    isLoading,
    customerName,
    selectedRouteId,
    onFilterTreeItemPress,
  } = useAssignRoutes();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Assign Routes',
        subtitle: customerName || '',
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
          placeholderText: 'Search for Routes',
          onSearchAction: () => setShowSearch(false),
        },
      }}
      showSteps
      stepsProps={{ currentStep: 3 }}
    >
      <div className="assign-route-container">
        <div className="assign-route-list">
          {isPageLoading ? (
            <ListSkeleton height={60} className="assign-route-list--loader" />
          ) : (
            <>
              <div className="assign-route-list__heading font-semibold">
                {'Assign Route'}
              </div>
              <div className="assign-route-tree-view">
                <TreeFilterItem
                  data={routesData?.Routes as TreeFilterOption}
                  onItemPress={(id, hasChildren) =>
                    onFilterTreeItemPress(
                      TreeFilterKeys.Routes,
                      id,
                      hasChildren
                    )
                  }
                />
              </div>
            </>
          )}
        </div>
        {selectedRouteId?.length > 0 && (
          <div className="assign-route-button--container">
            <CommonButton
              onPress={handleAssignRouteById}
              text="Assign Route"
              buttonStyle="assign-route-button--container-view"
              loading={isLoading}
              spinnerColor="white"
              spinnerSize={20}
            />
          </div>
        )}
      </div>
    </ScreenWrapper>
  );
};
