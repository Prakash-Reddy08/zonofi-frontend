import React from 'react';
import { ScreenWrapper } from '../../layout';
import {
  Avatar,
  CommonButton,
  Divider,
  NetworkStatus,
  SVGS,
  TouchableOpacity,
  useAssignBeatPlan,
} from '@zonofi/seller-hub';
import { ReactComponent as Location } from '@zonofi/svg-icons/location.svg';
import './assign-beat-plan-screen.scss';
import { BeatPlanTypeEnum } from '@zonofi/zono-money-store';

export const AssignBeatPlanScreen: React.FC = () => {
  const {
    customerName,
    customerDetails,
    isBeatPlanByRoute,
    isloading,
    onCreateAndAssignBeatPlan,
    onEditRoutePress,
    periodicBeatPlanInfo,
  } = useAssignBeatPlan();

  const beatPlanSections = [
    {
      key: 'customer',
      heading: 'Customer',
      avatar: (
        <Avatar
          profileUrl=""
          id={customerDetails?.customerId}
          title={customerDetails?.companyName}
          size={36}
          fontSize="12px"
          style={{ marginRight: '12px' }}
        />
      ),
      title: customerDetails?.companyName,
      subView: (
        <div className="assign-beat-plan-data-info__sub-title font-regular">
          {`${customerDetails?.customerName} • +${customerDetails?.mobile}`}
        </div>
      ),
      showEdit: false,
    },
    ...(customerDetails?.routeCustomerGroup
      ? [
          {
            key: 'route',
            heading: 'Assign to Route',
            avatar: (
              <Avatar
                icon={<Location />}
                iconBgColor="#E5EFFF"
                size={36}
                style={{ marginRight: '12px' }}
              />
            ),
            title: customerDetails.routeCustomerGroup.routeName,
            subView: (
              <div className="assign-beat-plan-data-info__sub-view">
                <img src={SVGS.CustomersTree} alt="customers" />
                <div className="assign-beat-plan-data-info__sub-title font-regular">
                  {`${customerDetails.routeCustomerGroup.customerGroupMembersCount} Customers`}
                </div>
              </div>
            ),
            showEdit: true,
            onEditPress: onEditRoutePress,
          },
        ]
      : []),
  ];

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Beat Plan',
          subtitle: customerName || '',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
        showSteps
        stepsProps={{ currentStep: 4 }}
      >
        <div className="assign-beat-plan-container">
          <div className="assign-beat-plan-view">
            <div className="assign-beat-plan-data">
              {beatPlanSections.map((section) => (
                <div key={section.key} className="assign-beat-plan-data-header">
                  <div className="assign-beat-plan-data-header__heading font-semibold">
                    {section.heading}
                  </div>

                  <Divider className="assign-beat-plan-divider" />

                  <div className="assign-beat-plan-data-info">
                    {section.avatar}

                    <div className="assign-beat-plan-data-info__view">
                      <div>
                        <div className="assign-beat-plan-data-info__title font-semibold">
                          {section.title}
                        </div>
                        {section.subView}
                      </div>

                      {section.showEdit && (
                        <TouchableOpacity onPress={section.onEditPress}>
                          <img src={SVGS.PencilIcon} />
                        </TouchableOpacity>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="beat-plan-data-view">
              <div className="beat-plan-data-view__header">
                <div className="assign-beat-plan-data-header__heading font-semibold">
                  {'Beat Plan'}
                </div>
                {/* <div className="beat-plan-data-view__header-periodic font-regular">
                  {'Non-Periodic'}
                </div> */}
              </div>

              <Divider className="assign-beat-plan-divider" />

              <div className="beat-plan-data-view__info-text font-regular">
                {isBeatPlanByRoute ? (
                  <>
                    <span className="font-semibold">
                      {customerDetails?.companyName}
                    </span>
                    {' is assigned to the '}
                    <span className="font-semibold">
                      {customerDetails?.routeCustomerGroup?.routeName}
                    </span>
                    {' route and will be added to your '}
                    <span className="font-semibold">
                      {`${
                        periodicBeatPlanInfo === BeatPlanTypeEnum.Routes
                          ? 'periodic'
                          : 'non-periodic'
                      } route beat plan.`}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold">
                      {customerDetails?.companyName}
                    </span>
                    {' will be added to your '}
                    <span className="font-semibold">
                      {'non-periodic customer beat plan.'}
                    </span>
                  </>
                )}
              </div>
              <div className="beat-plan-data-view__note-text font-regular">
                {
                  'This is a non-periodic beat plan, so visits won’t be scheduled automatically.'
                }
              </div>
            </div>
          </div>
          <div className="beat-plan-button--container">
            <CommonButton
              onPress={onCreateAndAssignBeatPlan}
              text="Create & Assign Beat Plan"
              buttonStyle="beat-plan-button--container-view"
              loading={isloading}
              spinnerColor="white"
              spinnerSize={20}
            />
          </div>
        </div>
      </ScreenWrapper>
    </>
  );
};
