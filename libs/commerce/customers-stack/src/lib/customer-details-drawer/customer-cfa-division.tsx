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
  DivisionDaum,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';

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
  const [selectDivisionsDrownAction, setSelectedDivisionsDrowAction] =
    useState(false);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [updateCustomerAPI] = useOrgsUpdateCustomersMutation();
  const [getDivisionsResponse, setGetDivisionsResponse] = useState<
    DivisionDaum[]
  >([]);

  const [searchTerm, setSearchTerm] = useState('');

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
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 0,
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <Avatar sx={{ bgcolor: avatarColors[index % avatarColors.length] }}>
              <img src={SVGS.Map} width={18} />
            </Avatar>
            <ListItemText
              onClick={() => {
                // supplier?.id && handleToggle(supplier?.id);
              }}
              style={{ cursor: 'pointer', margin: 0 }}
              primary={
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  style={{ marginBottom: '2px' }}
                >
                  <span className="cfa-division-name{">{data?.name}</span>
                  <span title={data?.isLocked ? 'Locked' : 'Unlocked'}>
                    <span className="icon" style={{ marginLeft: '8px' }}>
                      {data?.isLocked ? (
                        <span className="locked">
                          <img src={SHARED_SVGS.LockIconNew} />
                          Locked
                        </span>
                      ) : (
                        <span className="unlocked">
                          <img src={SHARED_SVGS.UnLockIconNew} />
                          Unlocked
                        </span>
                      )}
                    </span>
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
                  width={20}
                  height={20}
                  alt="Expand Less"
                />
              ) : (
                <img
                  src={SHARED_SVGS.SelectArrowDown}
                  width={20}
                  height={20}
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
          {isEditing ? (
            <div>
              <div className="listItems-edit">
                <span
                  className="listItems-edit-header primary-font-semibold"
                  style={{ margin: 0 }}
                >
                  Edit Divisions
                </span>
                <div
                  className="listItems-edit-select"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setSelectedDivisionsDrowAction(!selectDivisionsDrownAction);
                  }}
                >
                  <span className="listItems-edit-select-text primary-font-regular">
                    Select Divisions
                  </span>
                  <ListItemSecondaryAction>
                    <IconButton>
                      {selectDivisionsDrownAction ? (
                        // <ExpandLessIcon />
                        <img
                          src={SHARED_SVGS.SelectArrowUp}
                          width={16}
                          height={16}
                          style={{ marginTop: 45 }}
                          alt=""
                        />
                      ) : (
                        // <ExpandMoreIcon />
                        <img
                          src={SHARED_SVGS.SelectArrowDown}
                          width={16}
                          style={{ marginTop: 45 }}
                          height={16}
                          alt=""
                        />
                      )}
                    </IconButton>
                  </ListItemSecondaryAction>
                </div>
              </div>
            </div>
          ) : (
            <span className="divisionCount">
              Divisions ({divisions.length})
            </span>
          )}
          {/* {isEditing ? (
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
          )} */}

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
                    className="detailsSec primary-font-regualr"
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
                  >
                    <span className="name">{i.name}</span>
                  </div>
                );
              },
            )}
          </div>
        </AccordionDetails>
        {selectDivisionsDrownAction && (
          <div
            style={{
              position: 'absolute',
              top: '91%',
              left: '16px',
              right: '16px',
              zIndex: 1000,
              display:
                selectDivisionsDrownAction && isEditing ? 'block' : 'none',
            }}
            className="select-divisions-popup"
          >
            <div style={{ padding: '0px 16px 4px 16px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0px',
                  paddingBottom: '12px',
                }}
                className="division_head_sec"
              >
                <div className="title-with-tooltip">
                  <span className="select-divisions-popup-title primary-font-semibold">
                    Selected Divisions ({selectedDivisions?.length || 0}/
                    {getDivisionsResponse?.length})
                  </span>
                  {/* <CustomerDetailsTooltip tooltipKey="division" /> */}
                </div>
                {selectedDivisions?.length > 0 && (
                  <span
                    className="clear_division primary-font-regular"
                    onClick={() => {
                      setSelectedDivisions([]);
                    }}
                    style={{ cursor: 'pointer', color: '#DD360C' }}
                  >
                    Clear Selection
                  </span>
                )}
              </div>
              <TextField
                variant="outlined"
                fullWidth
                placeholder="Search"
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {/* <SearchIcon /> */}
                      <img
                        src={SHARED_SVGS.SearchIconNew}
                        width={20}
                        alt="unchecked"
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    height: '36px',
                    fontFamily: "'Seogoe-UI-VF', sans-serif",
                    fontSize: '14px',
                    borderColor: '#d9d9d9',
                    borderRadius: '6px',
                    padding: '8px',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#d9d9d9',
                  },
                  '& .MuiOutlinedInput-root.Mui-focused': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#32A7E8',
                    },
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#b3b3b3',
                  },
                }}
              />
              <div
                className="supplier_division_sec"
                style={{
                  paddingLeft: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  paddingTop: '8px',
                  maxHeight: '200px',
                  overflow: 'scroll',
                  gap: '2px',
                }}
              >
                <div
                  onChange={() => {
                    if (selectedDivisions?.length > 0) {
                      setSelectedDivisions([]);
                    } else {
                      const getDivisionResIds =
                        getDivisionsResponse?.map((each) => each?.id) ?? [];
                      setSelectedDivisions(getDivisionResIds);
                    }
                  }}
                >
                  <Checkbox
                    edge="start"
                    checked={
                      selectedDivisions?.length > 0 &&
                      selectedDivisions?.length === getDivisionsResponse?.length
                    }
                    sx={{
                      color: '#CCCCCC',
                      transform: 'scale(0.9)',
                      '&.MuiCheckbox-indeterminate': {
                        color: '#32A7E8',
                      },
                      '&.Mui-checked': {
                        color: '#32A7E8',
                      },
                      '&.MuiCheckbox-root': {
                        borderRadius: '6px',
                      },
                    }}
                  />
                  <span className="primary-font-regular">Select All</span>
                </div>

                {getDivisionsResponse?.map((division, index) => {
                  const isSelected = (selectedDivisions || []).some((div) =>
                    division?.id?.includes(div),
                  );

                  return (
                    <div key={index}>
                      <Checkbox
                        edge="start"
                        checked={isSelected}
                        onChange={() => {
                          if (isSelected) {
                            const filterSelectDivision =
                              selectedDivisions?.filter(
                                (each) => each !== division?.id,
                              );
                            setSelectedDivisions(filterSelectDivision);
                          } else {
                            setSelectedDivisions((prev) => [
                              ...prev,
                              division?.id,
                            ]);
                          }
                        }}
                        sx={{
                          color: '#CCCCCC',
                          transform: 'scale(0.9)',
                          '&.MuiCheckbox-indeterminate': {
                            color: '#32A7E8',
                          },
                          '&.Mui-checked': {
                            color: '#32A7E8',
                          },
                          '&.MuiCheckbox-root': {
                            borderRadius: '6px',
                          },
                        }}
                      />
                      <span className="primary-font-regular">
                        {division?.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="cfa-division-footer-container">
              <ZoButton
                label={'Save'}
                onClick={() => {
                  setIsEditing(false);
                  updateSelectedCfa();
                }}
                style={{
                  display: 'flex',
                  padding: '4px 8px',
                  justifyContent: 'center',
                  width: '42px',
                  height: '24px',
                  alignItems: 'center',
                  borderRadius: '4px',
                  backgroundColor: '#32A7E8',
                }}
              />
              <ZoButton
                label={'Cancel'}
                onClick={() => {
                  setSelectedDivisionsDrowAction(false);
                  setSelectedDivisions([]);
                }}
                style={{
                  display: 'flex',
                  padding: '4px 8px',
                  justifyContent: 'center',
                  width: '52px',
                  height: '24px',
                  alignItems: 'center',
                  borderRadius: '4px',
                  backgroundColor: 'transparent',
                }}
              />
            </div>
          </div>
        )}

        {/* {isEditing && (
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
        )} */}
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
