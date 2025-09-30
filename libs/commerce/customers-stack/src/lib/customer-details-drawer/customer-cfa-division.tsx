import { CustomSvg, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState, useRef, useMemo } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  ListItemText,
  Typography,
} from '@mui/material';
import './customer-cfa-division.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  dispatch,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';

import { CfaDivisionDropDown } from '../customer-add-drawer-v2/components/OtherDetails/cfa-division-drop-down/cfa-division-dropdown';
import { SelectedDivisions } from '../customer-add-drawer-v2/types';

const DivisionComponent = (props: {
  index: number;
  expandedIndex: number | null;
  setExpandedIndex: (index: number | null) => void;
  setShowDivisions: (index: number) => void;
  showDivisions: number;
  data: any;
  customerDetails: any;
  handleGetCustomerDetails: any;
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const avatarColors = ['#F9D5FE', '#FDF7BC', '#FFE1D9', '#E5EFFF', '#FEE2BE'];
  const {
    index,
    expandedIndex,
    setExpandedIndex,
    data,
    customerDetails,
    handleGetCustomerDetails,
  } = props;
  const isExpanded = expandedIndex === index; // Check if this is the open accordion
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [updateCustomerAPI, updateCustomerAPIResponse] =
    useOrgsUpdateCustomersMutation();
  const selectedDivisionString = useMemo(() => {
    return data?.divisions?.map((each) => ({
      name: each?.name,
      code: each?.code,
    }));
  }, [data?.divisions]);
  const [selectedDivisions, setSelectedDivisions] = useState<SelectedDivisions>(
    { [data?.cfaCode ?? 0]: selectedDivisionString }
  );

  // Menu state
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const menuRef = useRef<HTMLDivElement>(null);

  const InvokeUpdateCustomer = async (updatedCfa) => {
    console.log(updatedCfa, 'return the updateCfa', customerDetails);
    const body = {
      senderWorkspaceId: workspaceId,
      phone: customerDetails?.phoneNumber,
      inviteId: customerDetails?.inviteId || '',
      customerDetails: {
        name: customerDetails?.name,
        companyName: customerDetails?.companyName,
        telephone: customerDetails?.phoneNumber,
        customerCode: customerDetails?.customerCode,
        importSource: 'manual',
      },
      cfa: updatedCfa,
    };
    try {
      await updateCustomerAPI({
        workspaceId: workspaceId,
        inviteId: customerDetails?.inviteId || '',
        body: body,
      });
      handleGetCustomerDetails();
    } catch (error) {
      console.error('Failed to create customer:', error);
    }
  };

  useEffect(() => {
    if (updateCustomerAPIResponse?.isSuccess) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Customer CFAs/Division',
          description: 'The CFAs/Division has been successfully updated',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateCustomerAPIResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Customer CFAs/Division',
          description: 'Something went wrong',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [updateCustomerAPIResponse]);

  const updateSelectedCfa = () => {
    const divisionsCodes = selectedDivisions[data?.cfaCode ?? 0]?.map(
      (each) => ({
        code: each?.code,
      })
    );
    const updatedCfaExistenData =
      customerDetails?.customerCfaDivisionCodes?.map((each) => {
        if (data?.cfaCode === each?.cfaCode) {
          return {
            divisionCodes: divisionsCodes,
            cfaCode: data?.cfaCode,
            salesOrg: '',
          };
        } else {
          return each;
        }
      });
    InvokeUpdateCustomer(updatedCfaExistenData);
  };

  const handleDeleteCfaDivision = () => {
    const updateCfaExistenData =
      customerDetails?.customerCfaDivisionCodes?.filter(
        (each) => each?.cfaCode !== data?.cfaCode
      );
    InvokeUpdateCustomer(updateCfaExistenData);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // ✅ Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        handleMenuClose();
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div className="details_cfaDivision">
      <Accordion
        expanded={isExpanded}
        onChange={() => setExpandedIndex(isExpanded ? null : index)}
        style={{
          boxShadow: 'none',
          border: '1px solid #ddd',
          borderRadius: 12,
          ...theme.fontConfig.regular,
          padding: 16,
        }}
      >
        <AccordionSummary
          // expandIcon={isExpanded ? <ExpandLess /> : <ExpandMore />}
          aria-controls="panel-content"
          id="panel-header"
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 0,
              }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                <Avatar
                  sx={{ bgcolor: avatarColors[index % avatarColors.length] }}
                >
                  <img src={SVGS.Map} width={18} />
                </Avatar>
                <ListItemText
                  onClick={() => {}}
                  style={{ cursor: 'pointer', margin: 0 }}
                  primary={
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      style={{ marginBottom: '2px' }}
                    >
                      <span className="customer-cfa-division-details-avtarTitle primary-font-semibold">
                        {data?.name}
                      </span>
                    </Typography>
                  }
                  secondary={
                    <Typography variant="body2" color="text.secondary">
                      <span className="mobile">+91 {data?.mobile}</span>
                      <span className="pointer">•</span>
                      <span className="divisionnumber">
                        {data?.divisions.length} Divisions
                      </span>
                    </Typography>
                  }
                />
              </div>
              {/* More Options (⋮) - Separate from AccordionSummary */}
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <img
                  src={SHARED_SVGS?.EditIconBlack}
                  alt=""
                  onClick={() => {
                    setAnchorEl(null);
                    setExpandedIndex(index);
                  }}
                />
                <CustomSvg
                  //@ts-ignore
                  svg={SVGS.DeleteNewIconComponent}
                  colors={{
                    fill: '#DD360C',
                  }}
                  height={20}
                  width={20}
                  onClick={() => {
                    setAnchorEl(null);
                    setShowDeletePopup(true);
                  }}
                />
              </div>
            </div>
            {!isExpanded && (
              <div className="cfa-divisions-list-expanded">
                {data.divisions.map(
                  (i: {
                    name: string | null | undefined;
                    code: string | null | undefined;
                    isActive: boolean | null | undefined;
                  }) => {
                    return (
                      <div key={i.name}>
                        <span className="cfa-divisions-list-expanded-title primary-font-regular">
                          {i.name}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </AccordionSummary>

        <AccordionDetails className="accDetails">
          <div className="cfa-division-drop-down">
            <div className="listItems-edit">
              <CfaDivisionDropDown
                isSwitchEnabled={true}
                expandedSupplier={data?.cfaCode}
                supplierId={data?.cfaCode}
                selectedDivisions={selectedDivisions}
                setSelectedDivisions={setSelectedDivisions}
              />
            </div>
            <div className="cfaDivison-details-button-container">
              <ZoButton
                label={'Cancel'}
                onClick={() => {
                  setExpandedIndex(null);
                }}
                className="cfaDivison-details-button-container-cancel"
              />
              <ZoButton
                label={'Save'}
                className="cfaDivison-details-button-container-save"
                onClick={() => {
                  updateSelectedCfa();
                }}
              />
            </div>
          </div>
        </AccordionDetails>
      </Accordion>
      {showDeletePopup && (
        <div className="deletePopupWrapper">
          <div className="deletePopup">
            <h4>Delete CFA</h4>
            <p>
              Customer will not have access to this CFA are you sure you want to
              proceed?
            </p>
            <div className="popupButtons">
              <button
                className="cancel"
                onClick={() => setShowDeletePopup(false)}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#fff',
                  border: '1px solid #ccc',
                  borderRadius: 4,
                  fontWeight: '600',
                }}
              >
                Cancel
              </button>
              <button
                className="delete"
                onClick={() => {
                  setShowDeletePopup(false);
                  handleDeleteCfaDivision();
                }}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#DD360C',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 4,
                  fontWeight: '600',
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DivisionComponent;
