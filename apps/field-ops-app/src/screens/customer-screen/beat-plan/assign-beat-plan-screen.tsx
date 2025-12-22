import React from 'react';
import { ScreenWrapper } from '../../layout';
import {
  Avatar,
  Divider,
  NetworkStatus,
  SVGS,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import {
  getExtraDetails,
  getWorkspace,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './assign-beat-plan-screen.scss';
import { i18nService } from '@zonofi/i18n';
import { ReactComponent as Location } from '@zonofi/svg-icons/location.svg';

export const AssignBeatPlanScreen: React.FC = () => {
  const workspace = useAppSelector(getWorkspace);
  const customerDetails = useAppSelector(getExtraDetails);
  console.log('customerDetails=-=--=-=-=<>>>', customerDetails);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Beat Plan',
          subtitle: workspace?.spaceName || '',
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
          {/* customer */}
          <div className="assign-beat-plan-data-heading">
            <div className="assign-beat-plan-data-heading__heading font-semibold">
              {'Customer'}
            </div>

            <Divider className="assign-beat-plan-divider" />

            <div className="assign-beat-plan-data-info">
              <Avatar
                profileUrl=""
                id={customerDetails?.customerId}
                title={customerDetails?.companyName}
                size={36}
                style={{
                  marginLeft: '0px',
                  marginRight: '12px',
                }}
                fontSize={'12px'}
              />

              <div className="assign-beat-plan-data-info__view">
                <div>
                  <div className="assign-beat-plan-data-info__title font-semibold">
                    {customerDetails?.companyName}
                  </div>
                  <div className="assign-beat-plan-data-info__sub-title font-regular">
                    {`${customerDetails?.customerName} • +${i18nService?.getCurrentDialCode()} ${customerDetails?.mobile}`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assign Route */}
          <div className="assign-beat-plan-data-heading">
            <div className="assign-beat-plan-data-heading__heading font-semibold">
              {'Assign to Route'}
            </div>

            <Divider className="assign-beat-plan-divider" />

            <div className="assign-beat-plan-data-info">
              <Avatar
                icon={<Location />}
                iconBgColor={'#E5EFFF'}
                profileUrl=""
                size={36}
                style={{
                  marginLeft: '0px',
                  marginRight: '12px',
                }}
              />

              <div className="assign-beat-plan-data-info__view">
                <div>
                  <div className="assign-beat-plan-data-info__title font-semibold">
                    {customerDetails?.routeCustomerGroup?.routeName}
                  </div>

                  <div className="assign-beat-plan-data-info__sub-view">
                    <img src={SVGS.CustomersTree} />
                    <div className="assign-beat-plan-data-info__sub-title font-regular">
                      {`${customerDetails?.routeCustomerGroup?.customerGroupMembersCount} Customers`}
                    </div>
                  </div>
                </div>

                <TouchableOpacity onPress={() => {}}>
                  <img src={SVGS.PencilIcon} />
                </TouchableOpacity>
              </div>
            </div>
          </div>
        </div>
      </ScreenWrapper>
    </>
  );
};
