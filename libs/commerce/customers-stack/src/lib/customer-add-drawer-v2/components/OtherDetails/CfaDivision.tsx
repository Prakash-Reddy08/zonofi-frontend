import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  Button,
  Checkbox,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Collapse,
  Switch,
  FormControlLabel,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { styled } from '@mui/system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { CompleteCustomerFormData } from '../../types';
import { useTranslation } from 'react-i18next';

interface Supplier {
  cfaCode: any;
  id: number;
  name: string;
  mobile: string;
  backgroundColor: string;
  isLocked: boolean;
  divisions: Division[];
}

const IOSSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& .MuiSwitch-thumb': {
        backgroundColor: '#fff',
      },
      '& + .MuiSwitch-track': {
        backgroundColor: theme.palette.mode === 'dark' ? '#2ECA45' : '#65C466',
        opacity: 1,
        border: 0,
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
    backgroundColor: '#8C8C8C',
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: '#fff',
    // backgroundColor: theme.palette.mode === 'dark' ? '#39393D' : '#E9E9EA',
    opacity: 1,
    // transition: theme.transitions.create(["background-color"], {
    //   duration: 500,
    // }),
  },
}));

interface Division {
  code: string;
  name: string;
}

type SelectedDivisions = {
  [key: number]: Division[]; // Key is a number, value is an array of Division objects
};
interface cfaDivisionProps {
  formData: CompleteCustomerFormData;
  setFormData: (data: CompleteCustomerFormData) => void;
  setSelectedDivisions: (value: any) => void;
  selectedDivisions: SelectedDivisions;
  isSwitchEnabled: boolean;
  setIsSwitchEnabled: (value: boolean) => void;
  isEdit: boolean;
}

const CfaDivision: React.FC<cfaDivisionProps> = ({
  formData,
  setFormData,
  selectedDivisions,
  setSelectedDivisions,
  isSwitchEnabled,
  setIsSwitchEnabled,
  isEdit,
}) => {
  const { t } = useTranslation('customer');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSupplier, setExpandedSupplier] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('all'); // "all", "unlocked", "locked"
  const [selectedSuppliers, setSelectedSuppliers] = useState<number>(0);
  const [selectDivisionsDrownAction, setSelectedDivisionsDrowAction] =
    useState(false);

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [localSelectDivision, setLocalSelectDivision] = useState<Division[]>(
    []
  );
  const [divisionsApiResponse, setDivisionApiResponse] = useState<Division[]>(
    []
  );
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [suppliers, setSupplier] = useState<Supplier[]>([]);
  const [searchKey, setSearchKey] = useState('');

  useEffect(() => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
    });
    divisionsAPI({
      workspaceId: selectedPrincipal?.sellerId,
      sortBy: 'createdDate',
    });
  }, []);

  useEffect(() => {
    divisionsAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchTerm,
    });
  }, [searchTerm]);

  useEffect(() => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchKey,
    });
  }, [searchKey]);

  const hashCode = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return hash;
  };

  useEffect(() => {
    if (cfaSearchAPIResponse.isSuccess) {
      if (divisionsAPIResponse.isSuccess) {
        const divisionsRes = divisionsAPIResponse?.data?.divisions.map(
          (eachDivision) => {
            return {
              code: eachDivision?.code,
              name: eachDivision?.name,
            };
          }
        );
        const avatarColors = [
          '#F9D5FE',
          '#FDF7BC',
          '#FFE1D9',
          '#E5EFFF',
          '#FEE2BE',
        ];
        setDivisionApiResponse(divisionsRes);

        const cfaRes = cfaSearchAPIResponse?.data?.cfas.map(
          (eachCfaRes, index) => {
            const eachCfaResId = eachCfaRes?.id ? hashCode(eachCfaRes.id) : 0;
            return {
              id: eachCfaResId,
              name: eachCfaRes?.supplierName,
              mobile: eachCfaRes?.phone,
              // backgroundColor: '#F9D5FE',
              backgroundColor: avatarColors[index % avatarColors.length],
              isLocked: !eachCfaRes?.isActive,
              divisions: divisionsRes,
              cfaCode: eachCfaRes?.fulfillmentLocationCode,
            };
          }
        );
        setSupplier(cfaRes);
      }
    }
  }, [cfaSearchAPIResponse, divisionsAPIResponse]);

  // Handle toggle of IOSSwitch

  // Handle checkbox selection
  const handleSupplierSelect = (isSelected: boolean) => {
    setSelectedSuppliers((prevCount) =>
      isSelected ? prevCount + 1 : prevCount - 1
    );
  };

  // Filter suppliers based on the active filter
  const filteredSuppliers = suppliers.filter((supplier) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unlocked') return !supplier.isLocked;
    if (activeFilter === 'locked') return supplier.isLocked;
    return true;
  });

  // Filter suppliers based on the search term
  const searchFilteredSuppliers = suppliers;

  // Count suppliers based on the filter
  const allCount = suppliers.length;
  const unlockedCount = suppliers.filter(
    (supplier) => !supplier.isLocked
  ).length;
  const lockedCount = suppliers.filter((supplier) => supplier.isLocked).length;

  const updateDivisionList = (supplierId: number) => {
    if (expandedSupplier === supplierId) {
      setSelectedDivisions((prev) => {
        return {
          ...prev,
          [supplierId]: localSelectDivision,
        };
      });
    } else {
      setLocalSelectDivision(selectedDivisions[supplierId] || []);
    }

    setExpandedSupplier(expandedSupplier === supplierId ? null : supplierId);
    setSelectedDivisionsDrowAction(false);
  };

  const deleteDivisionList = (supplierId: number) => {
    if (supplierId) {
      setSelectedDivisions((prev) => {
        const updatedKey = { ...prev };
        delete updatedKey[supplierId];
        return updatedKey;
      });
    }
  };

  // Handle toggle for dropdown
  const handleToggle = (id: number) => {
    updateDivisionList(id);
  };

  // Handle division selection
  const handleDivisionClick = (division: Division) => {
    const supplierSelections = localSelectDivision || [];
    const isSelected = supplierSelections?.some(
      (item) => item.code === division.code
    );

    const updatedSelections = isSelected
      ? supplierSelections?.filter((item) => item.code !== division.code)
      : [...supplierSelections, division];
    setLocalSelectDivision(updatedSelections);
  };

  useEffect(() => {
    const allDivisionCodes = new Set(
      divisionsAPIResponse?.data?.divisions.map((division) => division.code)
    );

    const filteredSelectedDivisions = Object.entries(selectedDivisions)
      .map(([supplierId, divisions]) => {
        // Find the supplier based on supplierId
        const supplier = suppliers.find(
          (sup) => sup.id === parseInt(supplierId)
        );

        return supplier
          ? {
              divisionCodes: divisions
                .filter((division) => allDivisionCodes.has(division.code)) // filter valid divisions
                .map((division) => ({ code: division.code })),
              cfaCode: supplier?.cfaCode,
              salesOrg: '',
            }
          : null;
      })
      .filter((item) => item !== null);
    setFormData({
      ...formData,
      allCfa:
        filteredSelectedDivisions?.length > 0
          ? filteredSelectedDivisions
          : formData?.allCfa,
    });
  }, [selectedDivisions]);

  const handleSelectAllClick = (
    supplierId: number,
    allDivisions: Division[]
  ) => {
    const supplierSelections = localSelectDivision || [];

    const allSelected = allDivisions.every((division) =>
      supplierSelections.some((selected) => selected.code === division.code)
    );
    setLocalSelectDivision(allSelected ? [] : divisionsApiResponse);
  };

  // Clear selections
  const clearSelections = (supplierId: number) => {
    setLocalSelectDivision([]);
  };

  const handleCFADrowndop = (supplierId: number) => {
    if (expandedSupplier) {
      setExpandedSupplier(null);
      setSelectedDivisionsDrowAction(false);
      setLocalSelectDivision([]);
    } else {
      setExpandedSupplier(supplierId);
      setLocalSelectDivision(selectedDivisions[supplierId]);
      setSelectedDivisionsDrowAction(true);
    }
  };

  console.log(localSelectDivision, 'return the localSelectDivision');

  const handleCheckboxClick = (
    supplierId: number,
    allDivisions: Division[]
  ) => {
    const supplierSelections = expandedSupplier === supplierId;
    console.log(supplierSelections, 'return the supplierSelections');

    const allSelectedSupplier = supplierSelections ? [] : allDivisions;

    setSelectedDivisions((prev) => {
      if (supplierId in prev) {
        const { [supplierId]: _, ...rest } = prev; // omit the key
        return rest;
      }
      return {
        ...prev,
        [supplierId]: allSelectedSupplier,
      };
    });
    setLocalSelectDivision(supplierSelections ? [] : allDivisions);

    // Expand the dropdown if not already expanded
    if (expandedSupplier !== supplierId) {
      setExpandedSupplier(supplierId);
    } else {
      setExpandedSupplier(null);
    }

    setSelectedDivisionsDrowAction(supplierSelections ? false : true);
  };

  const totalSelectedSuppliers = useMemo(() => {
    let total = 0;
    for (let key in selectedDivisions) {
      if (selectedDivisions[key].length > 0) ++total;
    }
    return total;
  }, [selectedDivisions]);

  const searchFilteredSuppliersRes = isSwitchEnabled
    ? Object.entries(selectedDivisions)
        .filter(([_, divisions]) => divisions.length > 0)
        .map(([supplierId, divisions]) => {
          const supplier = suppliers.find(
            (sup) => sup.id === parseInt(supplierId)
          );

          return supplier;
        })
    : searchFilteredSuppliers ?? [];
  return (
    <div id="cfa_division">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '8px',
          pb: 2,
          bgcolor: 'rgb(236, 242, 247)',
        }}
      >
        {!isSwitchEnabled ? (
          <div className="cfa_division_cfalength primary-font-semibold">
            Select CFAs to assign to the customer
          </div>
        ) : (
          <>
            <div className="cfa_division_cfalength primary-font-semibold">
              {searchFilteredSuppliersRes?.length} CFAs
            </div>
            <div
              className="cfa_division_right_sec"
              onClick={() => {
                setIsSwitchEnabled(!isSwitchEnabled);
                setExpandedSupplier(null);
                setSelectedDivisionsDrowAction(false);
              }}
            >
              <img
                src={SHARED_SVGS.AddCircle}
                alt="add"
                className="cfa_division_right_sec-img"
                width={20}
                height={20}
              />
              <span className="cfa_division_right_sec_text primary-font-semibold">
                Assign CFAs
              </span>
            </div>
          </>
        )}
      </Box>
      {/* Search Input */}
      {!isSwitchEnabled && (
        <div style={{ padding: '8px 0px', borderRadius: '6px' }}>
          <TextField
            variant="outlined"
            fullWidth
            placeholder="Search"
            onChange={(e) => {
              setSearchKey(e.target.value);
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
                background: '#FFFFFF',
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
        </div>
      )}
      {(totalSelectedSuppliers > 0 && isSwitchEnabled) || !isSwitchEnabled ? (
        <Box
          sx={{
            p: 2,
            width: '100%',
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: '8px',
          }}
        >
          {!cfaSearchAPIResponse.isUninitialized &&
          !cfaSearchAPIResponse.isFetching &&
          filteredSuppliers.length === 0 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                height: '70vh',
              }}
            >
              <img
                src={SHARED_SVGS.NoDivisionsIcon}
                width={120}
                alt="No CFA's found"
              />
              <h4
                style={{
                  fontSize: '14px',
                  color: '#454545',
                  fontFamily: "'Seogoe-UI-VF', sans-serif",
                  padding: 0,
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                No CFA's found
              </h4>
            </div>
          ) : (
            <>
              {/* Supplier List */}
              <List>
                {searchFilteredSuppliersRes?.map((supplier) => (
                  <div key={supplier?.id}>
                    <ListItem
                      sx={{
                        alignItems: 'center',
                        mb: 1,
                        // border: '1px solid #d9d9d9',
                        border:
                          supplier?.id &&
                          selectedDivisions[supplier?.id]?.length > 0
                            ? '1px solid #32A7E8'
                            : '1px solid #d9d9d9',
                        borderRadius: '6px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        padding: '16px',
                      }}
                    >
                      <div className="listitems_data">
                        {!isSwitchEnabled && (
                          <Checkbox
                            edge="start"
                            checked={
                              (!!supplier?.id &&
                                selectedDivisions?.[supplier?.id]?.length > 0 &&
                                selectedDivisions?.[supplier?.id]?.length ===
                                  supplier?.divisions.length) ||
                              (expandedSupplier === supplier?.id &&
                                localSelectDivision?.length ===
                                  supplier?.divisions.length)
                            }
                            indeterminate={
                              (!!supplier?.id &&
                                selectedDivisions?.[supplier?.id]?.length > 0 &&
                                selectedDivisions?.[supplier?.id]?.length <
                                  supplier.divisions.length) ||
                              (expandedSupplier === supplier?.id &&
                                localSelectDivision?.length ===
                                  supplier?.divisions.length)
                            }
                            onChange={() =>
                              supplier?.id &&
                              handleCheckboxClick(
                                supplier?.id,
                                supplier?.divisions
                              )
                            }
                            icon={
                              <img
                                src={SHARED_SVGS.DefaultCheckboxNew}
                                width={20}
                                alt="unchecked"
                              />
                            }
                            checkedIcon={
                              <img
                                src={SHARED_SVGS.CheckedCheckboxNew}
                                width={20}
                                alt="checked"
                              />
                            }
                            indeterminateIcon={
                              <img
                                src={SHARED_SVGS.NeutralCheckboxNew}
                                width={20}
                                alt="indeterminate"
                              />
                            }
                            sx={{
                              color: '#CCCCCC',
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
                        )}

                        {/* Avatar */}
                        <ListItemAvatar
                          onClick={() => {
                            if (supplier?.id) handleCFADrowndop(supplier?.id);
                          }}
                        >
                          <Avatar sx={{ bgcolor: supplier?.backgroundColor }}>
                            <img src={SVGS.Map} width={18} />
                          </Avatar>
                        </ListItemAvatar>

                        {/* Supplier Details */}
                        <ListItemText
                          onClick={() => {
                            if (supplier?.id) handleCFADrowndop(supplier?.id);
                          }}
                          style={{ cursor: 'pointer', margin: 0 }}
                          primary={
                            <Typography
                              variant="subtitle1"
                              fontWeight="bold"
                              style={{ marginBottom: '2px' }}
                            >
                              <span className="title">{supplier?.name}</span>
                            </Typography>
                          }
                          secondary={
                            <Typography variant="body2" color="text.secondary">
                              <span className="mobile">
                                +91 {supplier?.mobile}
                              </span>
                              <span className="pointer">•</span>
                              <span className="divisionnumber">
                                {supplier?.divisions.length} Divisions
                              </span>
                            </Typography>
                          }
                        />

                        {/* Dropdown Icon */}
                        <div
                          style={{
                            display: 'flex',
                            gap: 12,
                            alignItems: 'center',
                          }}
                        >
                          {isSwitchEnabled &&
                            expandedSupplier !== supplier?.id &&
                            isSwitchEnabled && (
                              <img
                                src={SHARED_SVGS.EditIconBlack}
                                width={16}
                                height={20}
                                style={{ cursor: 'pointer' }}
                                alt="edit"
                                onClick={() => {
                                  supplier?.id && handleToggle(supplier.id);
                                }}
                              />
                            )}

                          {isSwitchEnabled && (
                            <ListItemSecondaryAction>
                              <CustomSvg
                                //@ts-ignore
                                svg={SVGS.DeleteNewIconComponent}
                                colors={{
                                  fill: '#DD360C',
                                }}
                                height={20}
                                width={20}
                                onClick={() => {
                                  if (supplier?.id)
                                    deleteDivisionList(supplier?.id);
                                }}
                              />
                            </ListItemSecondaryAction>
                          )}
                        </div>
                      </div>
                      {expandedSupplier !== supplier?.id &&
                        supplier?.id &&
                        isSwitchEnabled && (
                          <span
                            style={{
                              display: 'flex',
                              width: '100%',
                              gap: 2,
                            }}
                            className="primary-font-regular"
                          >
                            {selectedDivisions[supplier?.id]?.map((each) => (
                              <span className="eachselectedDivision">
                                {each?.name}
                              </span>
                            ))}
                          </span>
                        )}
                      {expandedSupplier === supplier?.id && (
                        <div
                          className="listItems-edit"
                          onClick={() => {
                            if (supplier?.id && selectDivisionsDrownAction) {
                              handleToggle(supplier?.id);
                            }
                            setSelectedDivisionsDrowAction(
                              !selectDivisionsDrownAction
                            );
                          }}
                        >
                          <div className="listItems-edit-select">
                            <span className="listItems-edit-select-div-text primary-font-regular">
                              {localSelectDivision?.length > 0 ? (
                                <>
                                  {localSelectDivision?.map((each) => (
                                    <div className="listItems-edit-select-div-text-each">
                                      <span className="listItems-edit-select-div-text-each-title">
                                        {each?.name}
                                      </span>
                                      <img
                                        src={SHARED_SVGS.closeBlackIcon}
                                        alt="close"
                                        width={16}
                                        height={16}
                                        onClick={() =>
                                          handleDivisionClick(each)
                                        }
                                      />
                                    </div>
                                  ))}
                                </>
                              ) : (
                                <span>Select Divisions</span>
                              )}
                            </span>
                            <ListItemSecondaryAction>
                              <IconButton>
                                {selectDivisionsDrownAction ? (
                                  // <ExpandLessIcon />
                                  <img
                                    src={SHARED_SVGS.SelectArrowUp}
                                    width={16}
                                    height={16}
                                    alt=""
                                  />
                                ) : (
                                  // <ExpandMoreIcon />
                                  <img
                                    src={SHARED_SVGS.SelectArrowDown}
                                    width={16}
                                    height={16}
                                    alt=""
                                  />
                                )}
                              </IconButton>
                            </ListItemSecondaryAction>
                          </div>
                        </div>
                      )}

                      {/* Division Data */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '91%',
                          left: '16px',
                          right: '16px',
                          zIndex: 1000,
                          display:
                            selectDivisionsDrownAction &&
                            expandedSupplier === supplier?.id
                              ? 'block'
                              : 'none',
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
                                Divisions ({localSelectDivision?.length || 0}/
                                {supplier?.divisions?.length || 0})
                              </span>
                              {/* <CustomerDetailsTooltip tooltipKey="division" /> */}
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                gap: '12px',
                                justifyContent: 'center',
                              }}
                            >
                              <span
                                className="cfa-division-selectall primary-font-regular"
                                onClick={() => {
                                  setLocalSelectDivision(
                                    supplier?.divisions || []
                                  );
                                }}
                              >
                                Select All
                              </span>
                              {localSelectDivision?.length > 0 && (
                                <span
                                  className="clear_division primary-font-regular"
                                  onClick={() => {
                                    supplier?.id &&
                                      clearSelections(supplier?.id);
                                  }}
                                >
                                  Clear
                                </span>
                              )}
                            </div>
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
                              onChange={() =>
                                supplier?.id &&
                                handleSelectAllClick(
                                  supplier?.id,
                                  supplier?.divisions
                                )
                              }
                            >
                              <Checkbox
                                edge="start"
                                checked={
                                  supplier?.id &&
                                  localSelectDivision?.length > 0 &&
                                  localSelectDivision?.length ===
                                    supplier?.divisions.length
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
                              <span className="primary-font-regular">
                                Select All
                              </span>
                            </div>

                            {supplier?.divisions.map((division, index) => {
                              const isSelected = (
                                localSelectDivision || []
                              ).some((div) =>
                                division?.code?.includes(div.code)
                              );

                              return (
                                <div
                                  key={index}
                                  onClick={() => handleDivisionClick(division)}
                                  style={{ cursor: 'pointer' }}
                                >
                                  <Checkbox
                                    edge="start"
                                    checked={isSelected}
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
                      </div>
                    </ListItem>
                  </div>
                ))}
              </List>
            </>
          )}
        </Box>
      ) : (
        <Box
          sx={{
            textAlign: 'center',
            mt: 0,
            backgroundColor: '#fff',
            height: '76vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '8px',
          }}
        >
          <Typography
            variant="body1"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img src={SHARED_SVGS.NonSelectIcon} width={52} />
            <span style={{ fontSize: '12px', color: '#454545' }}>
              None Selected
            </span>
          </Typography>
        </Box>
      )}
    </div>
  );
};

export default CfaDivision;
