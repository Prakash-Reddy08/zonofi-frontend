import { CustomSvg, ThemeContext } from '@zonofi/shared';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import React, { useContext, useEffect, useState, useRef, useMemo } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Menu,
  MenuItem,
  IconButton,
  ListItemSecondaryAction,
  Avatar,
  ListItemText,
  Typography,
  TextField,
  InputAdornment,
  Checkbox,
} from '@mui/material';
import MoreVert from '@mui/icons-material/MoreVert';
import './customer-cfa-division.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { AvatarSizeVariants, ZoAvatar, ZoButton } from '@zonofi/zo-components';
import {
  dispatch,
  DivisionDaum,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { AutoCompleteCFADivision } from '../customer-add-drawer-v2/components/OtherDetails/cfa-division-drop-down/auto-complete-cfa-division';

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
  const [expanded, setExpanded] = useState(false);
  // const [divisions, setDivisions] = useState(props.data.divisions);
  const [viewMore, setViewMore] = useState(false);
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
  const [divisions, setDivisions] = useState(data.divisions);
  const [isDeleted, setIsDeleted] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [updateCustomerAPI, updateCustomerAPIResponse] =
    useOrgsUpdateCustomersMutation();
  const [getDivisionsResponse, setGetDivisionsResponse] = useState<
    DivisionDaum[]
  >([]);

  const [searchTerm, setSearchTerm] = useState('');

  const [isEditing, setIsEditing] = useState(false);
  const selectedDivisionString = useMemo(() => {
    return data?.divisions?.map((each) => ({
      label: each?.name,
      val: each?.code,
    }));
  }, [data?.divisions]);
  const [selectedDivisions, setSelectedDivisions] = useState<
    { label: string; val: string }[]
  >(selectedDivisionString);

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

  useEffect(() => {
    divisionsAPI({
      workspaceId: workspaceId,
      sortBy: 'createdDate',
      searchKey: searchTerm,
    });
  }, [searchTerm]);

  useEffect(() => {
    if (divisionsAPIResponse?.isSuccess) {
      const divisionsData: DivisionDaum[] =
        divisionsAPIResponse?.data?.divisions?.map((x) => ({
          id: x?.id,
          name: x?.name,
          code: x?.code,
          workspaceId: x?.workspaceId,
          isDefault: x?.isDefault,
          isActive: x?.isActive ?? false,
          createdDate: x?.createdDate ?? '',
          updatedDate: x?.updatedDate ?? '',
          isAssignedToCustomer: false,
          headDivisionId: x?.headDivisionId,
        })) ?? [];
      setGetDivisionsResponse(divisionsData);
    }
  }, [divisionsAPIResponse]);

  const updateSelectedCfa = () => {
    const divisionsCodes = selectedDivisions?.map((each) => ({
      code: each?.val,
    }));
    // const divisionsCodes = getDivisionsResponse
    //   .filter((eachDivision) => selectedDivisions.includes(eachDivision?.id))
    //   .map((each) => ({ code: each?.code }));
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

  const onBlurFn = (val: { code: string; name: string }[]) => {
    const changeIntoSelectedDivision = val?.map((each) => ({
      label: each?.name,
      val: each?.code,
    }));
    setSelectedDivisions(changeIntoSelectedDivision);
  };

  const cfaDivisionDrownfnProps = {
    name: 'cfaDivision',
    label: 'cfaDivision',
    onBlur: onBlurFn,
    onDelete: () => {},
    onOpen: () => {},
    isUpdatingVal: divisionsAPIResponse?.isLoading,
    folders: [],
    groups: [],
    value: selectedDivisions,
    options:
      getDivisionsResponse?.map((i) => {
        return {
          label: i?.name,
          val: i?.code,
        };
      }) || [],
    isLoadingOptions: divisionsAPIResponse?.isLoading,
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

  const handleSelectAllCheckBox = (status: boolean) => {
    const allDivisionResponse = getDivisionsResponse?.map((each) => {
      return {
        label: each?.name,
        val: each?.code,
      };
    });

    setSelectedDivisions(status ? [] : allDivisionResponse);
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

  if (isDeleted) return null; // <-- If deleted, return nothing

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
                    setIsEditing(true);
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
              <AutoCompleteCFADivision
                name={cfaDivisionDrownfnProps?.name}
                inputVal={cfaDivisionDrownfnProps?.value}
                onBlur={cfaDivisionDrownfnProps?.onBlur}
                onOpen={cfaDivisionDrownfnProps?.onOpen}
                options={cfaDivisionDrownfnProps?.options}
                isUpdatingVal={cfaDivisionDrownfnProps?.isUpdatingVal}
                isLoadingOptions={cfaDivisionDrownfnProps?.isLoadingOptions}
                setSearchTerm={setSearchTerm}
                handleSelectAllCheckBox={handleSelectAllCheckBox}
              />
            </div>
            <div className="cfaDivison-details-button-container">
              <ZoButton
                label={'Cancel'}
                onClick={() => {
                  setExpanded(false);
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
