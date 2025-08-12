import { ThemeContext } from '@zonofi/shared';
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
} from '@mui/material';
import MoreVert from '@mui/icons-material/MoreVert';
import './customer-cfa-division.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import {
  DivisionDaum,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';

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
  const [updateCustomerAPI] = useOrgsUpdateCustomersMutation();
  const [getDivisionsResponse, setGetDivisionsResponse] = useState<
    DivisionDaum[]
  >([]);

  const [isEditing, setIsEditing] = useState(false);
  const selectedDivisionString = useMemo(() => {
    return data?.divisions?.map((each) => each?.id);
  }, [data?.divisions]);
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>(
    selectedDivisionString,
  );

  // Menu state
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const menuRef = useRef<HTMLDivElement>(null);

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);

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
    divisionsAPI({
      workspaceId: workspaceId,
      sortBy: 'createdDate',
    });
  }, []);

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
    const divisionsCodes = getDivisionsResponse
      .filter((eachDivision) => selectedDivisions.includes(eachDivision?.id))
      .map((each) => ({ code: each?.code }));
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
        (each) => each?.cfaCode !== data?.cfaCode,
      );
    InvokeUpdateCustomer(updateCfaExistenData);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation(); // Prevent accordion from expanding
    setAnchorEl(event.currentTarget);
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

  if (isDeleted) return null; // <-- If deleted, return nothing

  return (
    <div className="details_cfaDivision">
      <Accordion
        expanded={isExpanded}
        onChange={() => setExpandedIndex(isExpanded ? null : index)}
        style={{
          width: '100%',
          boxShadow: 'none',
          border: '1px solid #ddd',
          borderRadius: 12,
          ...theme.fontConfig.regular,
        }}
      >
        <AccordionSummary
          // expandIcon={isExpanded ? <ExpandLess /> : <ExpandMore />}
          aria-controls="panel-content"
          id="panel-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex' }}>
            <div className="avatar-container">
              {/* <span
                style={{
                  textDecoration: 'none',
                }}
              >
                <Avatar
                  title={props.data.name}
                  cfa={true}
                  profileUrl={''}
                  size={32}
                />
              </span> */}
              <span className="avatar_icon">
                <ZoAvatar
                  title={props.data.name}
                  shape="round"
                  variant={AvatarSizeVariants.LARGE}
                />
              </span>
            </div>
            <div className="details-container">
              <div className="cfaDetails">
                <span className="name_unlock_sec">
                  <span className="name">{props.data.name}</span>
                  {/* <span className="unlocked">
                    <img src={SHARED_SVGS.UnLockIconNew} />
                    Unlocked
                  </span> */}
                </span>
                <span className="mobile_divisionNumber">
                  {/* <span className="mobile">+91 7893541511</span>
                  <span className="pointer">•</span> */}
                  <span className="divisionnumber">
                    {props.data.divisions.length} Divisions
                  </span>
                </span>
                {/* <span className='cfaCode'>#{props.data.cfaCode}</span> */}
              </div>
            </div>
          </div>
          {/* More Options (⋮) - Separate from AccordionSummary */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* Expand Icon */}
            {/* {isExpanded ? <ExpandLess /> : <ExpandMore />} */}
            <IconButton
              onClick={(event) => {
                event.stopPropagation(); // Prevent interference with accordion
                setExpandedIndex(isExpanded ? null : index);
              }}
              size="small"
              disabled={isTourActive}
              style={{
                transition: 'background-color 0.2s ease-in-out',
                cursor: !isTourActive ? 'pointer' : 'not-allowed',
              }}
            >
              {/* {isExpanded ? <ExpandLess /> : <ExpandMore />} */}
              {isExpanded ? (
                <img
                  src={SHARED_SVGS.SelectArrowUp}
                  width={16}
                  height={16}
                  alt="Expand Less"
                />
              ) : (
                <img
                  src={SHARED_SVGS.SelectArrowDown}
                  width={16}
                  height={16}
                  alt="Expand More"
                />
              )}
            </IconButton>
            <IconButton
              onClick={(event) => {
                event.stopPropagation(); // Prevent interference with accordion
                if (open) {
                  handleMenuClose();
                } else {
                  handleMenuClick(event);
                }
              }}
              size="small"
              disabled={isTourActive}
              style={{
                marginLeft: 4,
                cursor: !isTourActive ? 'pointer' : 'not-allowed',
                borderRadius: 2,
                backgroundColor: open ? '#ebf6fd' : 'transparent', // Change background color when open
                transition: 'background-color 0.2s ease-in-out',
                // display: 'none'
              }}
            >
              <MoreVert />
            </IconButton>
          </div>
        </AccordionSummary>

        <AccordionDetails className="accDetails">
          {/* <span className='divisionCount'>
            Divisions ({props.data.divisions.length})
          </span> */}
          {isEditing ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span className="divisionCount">
                Edit Division ({divisions.length}/{getDivisionsResponse.length})
              </span>
              {divisions.length > 0 && (
                <button
                  style={{
                    padding: '4px 8px',
                    color: '#DD360C',
                    border: 'none',
                    borderRadius: 4,
                    cursor: 'pointer',
                    fontWeight: '600',
                  }}
                  onClick={() => {
                    setSelectedDivisions([]);
                  }}
                >
                  Clear Selection
                </button>
              )}
            </div>
          ) : (
            <span className="divisionCount">
              Divisions ({divisions.length})
            </span>
          )}
          {isEditing ? (
            <div
              className="accDetails_Sec"
              style={{ overflow: 'scroll', maxHeight: '370px' }}
            >
              {' '}
              {getDivisionsResponse.map(
                (i: {
                  name: string | null | undefined;
                  code: string | null | undefined;
                  isActive: boolean | null | undefined;
                  id: string;
                }) => {
                  const isSelected = selectedDivisions.includes(i?.id || '');
                  return (
                    <div
                      className="detailsSec"
                      key={i.name}
                      onClick={() => {
                        if (isEditing) {
                          if (isSelected) {
                            setSelectedDivisions(
                              selectedDivisions.filter(
                                (eachSelectedId) => eachSelectedId !== i?.id,
                              ),
                            );
                          } else {
                            setSelectedDivisions([
                              ...selectedDivisions,
                              i.id || '',
                            ]);
                          }
                        }
                      }}
                      style={{
                        border: '1px solid #d9d9d9',

                        backgroundColor: isSelected ? '#CEEAF9' : '#fff',
                        // borderRadius: 6,
                        // marginBottom: 8,
                        // padding: 8,
                        cursor: isEditing ? 'pointer' : 'default',
                        // borderRadius: 6,
                        // marginBottom: 8,
                        // padding: 8,

                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span className="name">{i.name}</span>
                    </div>
                  );
                },
              )}
            </div>
          ) : (
            <div
              className="accDetails_Sec"
              style={{ overflow: 'scroll', maxHeight: '370px' }}
            >
              {data.divisions.map(
                (i: {
                  name: string | null | undefined;
                  code: string | null | undefined;
                  isActive: boolean | null | undefined;
                }) => {
                  // const isSelected = selectedDivisions.includes(i.name || '');
                  return (
                    // <div className='detailsSec'>
                    //   <span className='name'>{i?.name}</span>
                    //   {/* <span className='code'>{i?.code}</span> */}
                    //   {/* <span className='status'>
                    //     {<CustomerCfaDivisionTag isActive={i.isActive} />}
                    //   </span> */}
                    // </div>
                    <div
                      className="detailsSec"
                      key={i.name}
                      // onClick={() => {
                      //   if (isEditing) {
                      //     if (isSelected) {
                      //       setSelectedDivisions(
                      //         selectedDivisions.filter(
                      //           (name) => name !== i.name
                      //         )
                      //       );
                      //     } else {
                      //       setSelectedDivisions([
                      //         ...selectedDivisions,
                      //         i.name || '',
                      //       ]);
                      //     }
                      //   }
                      // }}
                      style={{
                        border: '1px solid #d9d9d9',
                        backgroundColor: '#fff',
                        // borderRadius: 6,
                        // marginBottom: 8,
                        // padding: 8,
                        cursor: 'default',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span className="name">{i.name}</span>
                    </div>
                  );
                },
              )}
            </div>
          )}
        </AccordionDetails>
        {isEditing && (
          <div
            className="edit-buttons"
            style={{
              display: 'flex',
              gap: 12,
              marginBottom: 16,
              justifyContent: 'end',
            }}
          >
            <button
              style={{
                padding: '8px',
                backgroundColor: '#fff',
                color: '#32A7E8',
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '600',
              }}
              onClick={() => {
                setSelectedDivisions(data?.divisions.map((each) => each?.id));
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
            <button
              style={{
                padding: '8px',
                backgroundColor: '#32A7E8',
                color: '#fff',
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
                fontSize: '14px',
                minWidth: '100px',
                fontWeight: '600',
              }}
              onClick={() => {
                setIsEditing(false);
                updateSelectedCfa();
              }}
            >
              Save
            </button>
          </div>
        )}
      </Accordion>
      <div className="moreVert_icon">
        <div ref={menuRef}>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            // onClose={() => setAnchorEl(null)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            disablePortal={false} // Ensure the menu is rendered in the body, not inside the parent
            disableEnforceFocus={true}
            disableAutoFocusItem={true}
            sx={{
              zIndex: 2000, // Higher than the drawer's z-index
              position: 'inherit',
            }}
          >
            <MenuItem
              onMouseDown={(e) => {
                e.stopPropagation(); // Stop event bubbling
                setAnchorEl(null);
                setIsEditing(true);
                setExpandedIndex(index);
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                '&:hover': {
                  backgroundColor: '#EBF6FD',
                },
              }}
            >
              <span className="edit-icon" style={{ display: 'flex' }}>
                <SHARED_SVGS.EditIcon color="black" />
              </span>
              Edit
            </MenuItem>
            <MenuItem
              // onClick={() => {
              //   setAnchorEl(null);
              //   console.log("Delete clicked");
              // }}
              // onMouseDown={(e) => {
              //   e.stopPropagation();
              //   setAnchorEl(null);
              //   handleDeleteCfaDivision();
              // }}
              onMouseDown={(e) => {
                e.stopPropagation();
                setAnchorEl(null);
                setShowDeletePopup(true);
              }}
              disabled={customerDetails?.customerCfaDivisionCodes?.length === 1}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                '&:hover': {
                  backgroundColor: '#FCEBE7',
                },
              }}
              className="delete"
            >
              <span className="delete-icon" style={{ display: 'flex' }}>
                <SHARED_SVGS.DeleteIcon width={18} color="#DD360C" />
              </span>
              Delete
            </MenuItem>
          </Menu>
          {showDeletePopup && (
            <div className="deletePopupWrapper">
              <div className="deletePopup">
                <h4>Delete CFA</h4>
                <p>
                  Customer will not have access to this CFA are you sure you
                  want to proceed?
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
      </div>
    </div>
  );
};

export default DivisionComponent;
