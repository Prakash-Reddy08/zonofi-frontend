import React, { useEffect } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  addCustomerModalGroupRef,
  Avatar,
  CommonButton,
  Divider,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  SVGS,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import {
  BeatPlanTypeEnum,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getExtraDetails,
  getNonPeriodicBeatPlanInfo,
  getUserData,
  getWorkspace,
  showToast,
  useAppSelector,
  useUpdateBeatPlanMutation,
} from '@zonofi/zono-money-store';
import './assign-beat-plan-screen.scss';
import { i18nService } from '@zonofi/i18n';
import { ReactComponent as Location } from '@zonofi/svg-icons/location.svg';
import { useNavigate } from 'react-router-dom';

export const AssignBeatPlanScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const customerDetails = useAppSelector(getExtraDetails);
  const beatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const inviteId = useAppSelector(getUserData)?.inviteId;

  const [updateBeatPlanApi, updateBeatPlanApiResponse] =
    useUpdateBeatPlanMutation();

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
          {`${customerDetails?.customerName} • +${i18nService.getCurrentDialCode()} ${customerDetails?.mobile}`}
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
            onEditPress: () => navigate(FIELD_OPS_ROUTES.ASSIGN_ROUTES),
          },
        ]
      : []),
  ];

  const onCreateAndAssignBeatPlan = () => {};

  useEffect(() => {
    if (updateBeatPlanApiResponse.isSuccess && updateBeatPlanApiResponse.data) {
      dispatch(clearSelectedItemIds());
      navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST);

      setTimeout(() => {
        addCustomerModalGroupRef?.current?.openSuccessModal();
      }, 100);
    }
    if (updateBeatPlanApiResponse.isError) {
      dispatch(
        showToast({
          message: 'Failed to update the beat plan for the customer',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [updateBeatPlanApiResponse]);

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
                <div className="beat-plan-data-view__header-periodic font-regular">
                  {'Non-Periodic'}
                </div>
              </div>

              <Divider className="assign-beat-plan-divider" />

              <div className="beat-plan-data-view__info-text font-regular">
                {beatPlanInfo?.beatType === BeatPlanTypeEnum.Routes ? (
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
                      {'today’s beat plan.'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold">
                      {customerDetails?.companyName}
                    </span>
                    {' will be added to your '}
                    <span className="font-semibold">
                      {'today’s beat plan.'}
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
              loading={updateBeatPlanApiResponse?.isLoading}
              spinnerColor="white"
              spinnerSize={20}
            />
          </div>
        </div>
      </ScreenWrapper>
    </>
  );
};
