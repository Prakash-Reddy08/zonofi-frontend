import React from 'react';
import {
  dispatch,
  updateSelectedItemSingleSelection,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';
import {
  CommonButton,
  ListSkeleton,
  NetworkStatus,
  RouteListCard,
  SVGS,
  useAssignRoutes,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import './assign-routes-screen.scss';
import { isEmpty } from 'lodash';

export const AssignRoutesScreen: React.FC = () => {
  const {
    routeData,
    isPageLoading,
    showSearch,
    setShowSearch,
    handleAssignRouteById,
    isLoading,
    customerName,
    selectedRouteId,
  } = useAssignRoutes();

  console.log('i am here in assign routes', routeData);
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
          ) : isEmpty(routeData) ? (
            <div className="no-assign-route-list">
              <img src={SVGS.NoAssignRoutes} />
              <div className="no-assign-route-list__heading font-semibold">
                {'No Routes Found'}
              </div>
              <div className="no-assign-route-list__sub-heading font-regular">
                {'You don’t have any routes yet. Create a new route.'}
              </div>
            </div>
          ) : (
            routeData?.map((route, index) => (
              <RouteListCard
                key={route?.id}
                route={{
                  id: route?.routeId,
                  name: route?.route?.name,
                  numberOfCustomers: route?.route?.customerCount ?? 0,
                }}
                isFirst={index === 0}
                isLast={index === routeData?.length - 1}
                selectionMode={true}
                onCheckboxToggle={(id) =>
                  dispatch(updateSelectedItemSingleSelection(id))
                }
              />
            ))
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
