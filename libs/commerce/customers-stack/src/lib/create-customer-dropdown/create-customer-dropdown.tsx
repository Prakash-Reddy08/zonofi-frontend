import React, { useEffect, useRef } from 'react';
import { Text } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  CustomerActions,
  updateActiveTourTooltipIndex,
  useAppSelector,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getUserData,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { CustomBeacon, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { finService } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Button } from '@mui/material';

interface CreateCustomerDropdownProps {
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  setFormEdited: React.Dispatch<React.SetStateAction<boolean>>;
  isOpenDrawer: { open: boolean; type: string };
  setIsOpenDrawer: React.Dispatch<
    React.SetStateAction<{ open: boolean; type: string }>
  >;
  setSelectedAction: React.Dispatch<React.SetStateAction<string>>;
  selectedAction: string;
  goToUploadOrder: () => void;
  goToSyncCustomers: () => void;
  goToUploadCustomersHistory: () => void;
  downloadCustomerList: () => void;
  setRemoveCustomers?: React.Dispatch<React.SetStateAction<boolean>>;
  setAssignSegments: React.Dispatch<React.SetStateAction<boolean>>;
  setBulkInvite: React.Dispatch<React.SetStateAction<boolean>>;
  setRemoveSegments: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomFieldsDrawer: () => void;
  onClickDownloadHistory: () => void;
  navigateToBeatPlans: () => void;
}

export const CreateCustomerDropdown: React.FC<CreateCustomerDropdownProps> = ({
  popup,
  setPopup,
  setFormEdited,
  isOpenDrawer,
  setIsOpenDrawer,
  setSelectedAction,
  selectedAction,
  goToUploadOrder,
  goToSyncCustomers,
  goToUploadCustomersHistory,
  downloadCustomerList,
  setAssignSegments,
  setBulkInvite,
  setRemoveSegments,
  openCustomFieldsDrawer,
  onClickDownloadHistory,
  navigateToBeatPlans,
  setRemoveCustomers,
}) => {
  const dropdownRef = useRef(null);

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPopup(false);
        // setSelectedAction('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isOpenDrawer.open && isOpenDrawer.type === 'new') {
      setSelectedAction('');
    }
  }, [isOpenDrawer.open, isOpenDrawer.type]);

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div
        className="create-customer-button tour-add-customer-selector"
        onClick={() => {
          setPopup(!popup);
          // setSelectedAction('');
          if (!isOpenDrawer.open && isOpenDrawer.type === 'new') {
            setSelectedAction('');
          }
          setFormEdited(false);
          finService.trackEvent('customer-add', {
            user_id: userData?.id,
            email: userData?.email,
            name: userData?.firstName + ' ' + userData?.lastName,
            sellerWorkspaceId: workspaceId,
          });
          dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <SHARED_SVGS.AddCircleUnfilled
              color="#33a7e8"
              width={18}
              height={18}
            />
          }
          endIcon={
            <img
              src={SHARED_SVGS.ArrowDownBlue}
              alt=""
              style={{
                transition: 'transform 0.3s ease',
                transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          }
          sx={{
            // borderColor: '#78c4ef',
            color: '#33A7E8',
            textTransform: 'none',
            backgroundColor: popup ? '#e8f4fb' : '#e8f4fb',
            borderColor: popup ? '#78c4ef' : 'transparent',
            '&:hover': {
              backgroundColor: '#e0f2fe',
              borderColor: '#33A7E8',
            },
            fontSize: {
              xs: 14, // Default for extra small screens
              sm: 14, // Small screens
              md: 14, // Medium screens
              lg: 14, // Large screens (up to 1440px)
              xl: 16, // Extra large screens (1441px and above)
            },
          }}
        >
          <span className="primary-font-semibold">Add Customer</span>
        </Button>
        {activeTourTooltipIndex === 6 && isTourActive && (
          <CustomBeacon style={{ top: '5%', left: '50%' }} />
        )}
      </div>
      {popup && (
        <div
          className="primary-font-regular create-customer-pop-up"
          style={{ width: '248px' }}
        >
          <div
            className="create-customer-pop-up-item customer-list-add-customer-button-text tour-customer-dropdown-add-button"
            onClick={() => {
              setIsOpenDrawer({ open: true, type: 'new' });
              setSelectedAction(
                selectedAction === CustomerActions.AddCustomer
                  ? ''
                  : CustomerActions.AddCustomer
              );
              setPopup(false);
              setTimeout(() => {
                isTourActive &&
                  activeTourTooltipIndex === 7 &&
                  dispatch(
                    updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                  );
              }, 300);
            }}
          >
            <CustomSvg
              svg={SVGS.AddCircleBlackIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }]}
            >
              {CustomerActions.AddCustomer}
            </Text>
            {activeTourTooltipIndex === 7 && isTourActive && (
              <CustomBeacon style={{ top: '25%', left: '70%' }} />
            )}
          </div>
          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setSelectedAction(
                selectedAction === CustomerActions.BulkUpload
                  ? ''
                  : CustomerActions.BulkUpload
              );
              goToUploadOrder();
            }}
          >
            <CustomSvg
              svg={SVGS.BulkUploadIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              {CustomerActions.BulkUpload}
            </Text>
          </div>
          {/* <div
            className="create-customer-pop-up-item"
            onClick={() => {
              goToUploadOrder();
              setSelectedAction(
                selectedAction === CustomerActions.SyncFromWhatApp
                  ? ''
                  : CustomerActions.SyncFromWhatApp
              );
              goToSyncCustomers();
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.WhatsAppIconComponent}
              width={20}
              height={20}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              {CustomerActions.SyncFromWhatApp}
            </Text>
          </div> */}
          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              goToUploadCustomersHistory();
            }}
          >
            <CustomSvg
              svg={SVGS.UploadHistory}
              height={18.5}
              width={18.5}
              colors={{
                fill: '#3E3C3C',
              }}
            />
            <Text
              style={[{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }]}
            >
              Bulk Upload History
            </Text>
          </div>
          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setSelectedAction(
                selectedAction === CustomerActions.DownloadCustomers
                  ? ''
                  : CustomerActions.DownloadCustomers
              );
              downloadCustomerList();
            }}
          >
            <CustomSvg
              svg={SVGS.Download}
              height={18}
              width={18}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }]}
            >
              Download Customers
            </Text>
          </div>
          {/* <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setSelectedAction(
                selectedAction === CustomerActions.BeatPlans
                  ? ''
                  : CustomerActions.BeatPlans
              );
              navigateToBeatPlans();
            }}
          >
            <img src={SHARED_SVGS.BeatPlanIcon} style={{ height: 20 }} />
            <div
              style={{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }}
            >
              Beat Plans
            </div>
          </div> */}

          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              onClickDownloadHistory();
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.DownloadHistoryIcon}
              colors={{ fill: '#000' }}
              height={22}
              width={22}
              style={{ marginLeft: -2 }}
            />

            <div
              style={{ paddingLeft: 5, fontSize: 16, fontFamily: 'inherit' }}
            >
              Download History
            </div>
          </div>

          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              openCustomFieldsDrawer();
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.SettingsIconComponent}
              width={24}
              height={24}
              colors={{
                fill: '#000000',
              }}
              style={{ marginLeft: -4 }}
            />
            <div
              style={{ paddingLeft: 5, fontSize: 16, fontFamily: 'inherit' }}
            >
              Create Custom Fields
            </div>
          </div>

          <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setSelectedAction(
                selectedAction === CustomerActions.AssignSegments
                  ? ''
                  : CustomerActions.AssignSegments
              );
              setAssignSegments(
                selectedAction === CustomerActions.AssignSegments ? false : true
              );
              setBulkInvite(false);
              setRemoveSegments(false);
              setPopup(false);
            }}
          >
            <CustomSvg
              svg={SVGS.EditPencilBlackIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Assign Segments/Routes
            </Text>
          </div>
          <div
            style={{
              height: '1px',
              width: '100%',
              marginBlock: '4px',
              backgroundColor: 'rgb(240, 240, 240)',
            }}
          />
          <div
            className="primary-font-regular create-customer-pop-up-item delete"
            onClick={() => {
              setRemoveCustomers &&
                setRemoveCustomers(
                  selectedAction === CustomerActions.RemoveCustomers
                    ? false
                    : true
                );
              setSelectedAction(
                selectedAction === CustomerActions.RemoveCustomers
                  ? ''
                  : CustomerActions.RemoveCustomers
              );

              setBulkInvite(false);
              setAssignSegments(false);

              setPopup(false);
            }}
          >
            <CustomSvg
              //@ts-ignore
              svg={SVGS.DeleteNewIconComponent}
              colors={{}}
              height={18}
              width={18}
            />

            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  color: '#DD360C',

                  paddingLeft: 8,
                },
              ]}
            >
              Delete Customers
            </Text>
          </div>

          <div
            className="create-customer-pop-up-item delete"
            onClick={() => {
              setSelectedAction(
                selectedAction === CustomerActions.RemoveSegments
                  ? ''
                  : CustomerActions.RemoveSegments
              );
              setRemoveSegments(
                selectedAction === CustomerActions.RemoveSegments ? false : true
              );
              setBulkInvite(false);
              setAssignSegments(false);
              setPopup(false);
            }}
          >
            {/* <Icon
              name="minuscircleo"
              type="antdesign"
              size={16}
              color="#DD360C"
            /> */}
            <CustomSvg
              //@ts-ignore
              svg={SHARED_SVGS.CircleMinusRedIconComponent}
              colors={{}}
              height={18}
              width={18}
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' },
                {
                  color: '#DD360C',

                  paddingLeft: 8,
                },
              ]}
            >
              Remove Segments/Routes
            </Text>
          </div>
        </div>
      )}
    </div>
  );
};
