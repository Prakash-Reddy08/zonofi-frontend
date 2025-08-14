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
import { SHARED_SVGS } from '@zonofi/shared';
import { styled } from '@mui/system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { CompleteCustomerFormData } from '../../types';
import { useTranslation } from 'react-i18next';
import { CustomerDetailsTooltip } from '../../../cutomer-details-tooltip/customer-details-tooltip';
import { ZoButton } from '@zonofi/zo-components';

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
}

const CfaDivision: React.FC<cfaDivisionProps> = ({
  formData,
  setFormData,
  selectedDivisions,
  setSelectedDivisions,
}) => {
  const { t } = useTranslation('customer');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSupplier, setExpandedSupplier] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('all'); // "all", "unlocked", "locked"
  const [selectedSuppliers, setSelectedSuppliers] = useState<number>(0);
  const [selectDivisionsDrownAction, setSelectedDivisionsDrowAction] =
    useState(false);
  const [isSwitchEnabled, setIsSwitchEnabled] = useState<boolean>(false);
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [suppliers, setSupplier] = useState<Supplier[]>([]);
  const [searchKey, setSearchKey] = useState('');

  useEffect(() => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: '',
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
    if (searchKey !== '') {
      cfaSearchAPI({
        workspaceId: selectedPrincipal.sellerId,
        searchKey: searchKey,
      });
    }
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
  const handleSwitchToggle = () => {
    setIsSwitchEnabled((prev) => !prev);
    if (!isSwitchEnabled) {
      setSelectedSuppliers(0);
    }
  };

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

  // Handle toggle for dropdown
  const handleToggle = (id: number) => {
    setExpandedSupplier(expandedSupplier === id ? null : id);
  };

  // Handle division selection
  const handleDivisionClick = (supplierId: number, division: Division) => {
    setSelectedDivisions((prevState) => {
      const supplierSelections = prevState[supplierId] || [];
      const isSelected = supplierSelections.some(
        (item) => item.code === division.code
      );

      const updatedSelections = isSelected
        ? supplierSelections.filter((item) => item.code !== division.code)
        : [...supplierSelections, division];

      return {
        ...prevState,
        [supplierId]: updatedSelections,
      };
    });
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
    setSelectedDivisions((prevState) => {
      const supplierSelections = prevState[supplierId] || [];

      const allSelected = allDivisions.every((division) =>
        supplierSelections.some((selected) => selected.code === division.code)
      );

      return {
        ...prevState,
        [supplierId]: allSelected ? [] : allDivisions,
      };
    });
  };

  // Clear selections
  const clearSelections = (supplierId: number) => {
    setSelectedDivisions((prevState) => ({
      ...prevState,
      [supplierId]: [],
    }));
  };

  const handleCheckboxClick = (
    supplierId: number,
    allDivisions: Division[]
  ) => {
    // Expand the dropdown if not already expanded
    if (expandedSupplier !== supplierId) {
      setExpandedSupplier(supplierId);
    }

    setSelectedDivisions((prev) => {
      const supplierSelections = prev[supplierId] || [];
      const allSelected = allDivisions.every((division) =>
        supplierSelections.some((selected) => selected?.code === division.code)
      );

      return {
        ...prev,
        [supplierId]: allSelected ? [] : allDivisions, // Toggle select all or deselect all
      };
    });
  };

  // // Calculate total selected divisions
  // const totalSelectedDivisions = Object.values(selectedDivisions).reduce(
  //   (total, current) => total + current.length,
  //   0
  // );

  const totalSelectedSuppliers = useMemo(() => {
    let total = 0;
    for (let key in selectedDivisions) {
      if (selectedDivisions[key].length > 0) ++total;
    }
    return total;
  }, [selectedDivisions]);

  return (
    <div id="cfa_division">
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          paddingBlock: 8,
        }}
      >
        <SHARED_SVGS.InfoIconComponent />
        <span className="primary-font-regular" style={{ fontSize: 12 }}>
          {t('details.tooltips.cfa')}
        </span>
      </div>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '8px',
          pb: 2,
          bgcolor: 'rgb(236, 242, 247)',
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            onClick={() => setActiveFilter('all')}
            sx={{
              bgcolor: activeFilter === 'all' ? '#CEEAF9' : '#FFFFFF',
              border: `1px solid ${
                activeFilter === 'all' ? '#32A7E8' : '#D9D9D9'
              }`,
              fontSize: '12px',
              color: activeFilter === 'all' ? '#000000' : '#454545',
              textTransform: 'capitalize',
              borderRadius: '50px',
              padding: '4px 12px',
              lineHeight: '20px',
              '&:hover': {
                bgcolor: '#CEEAF9',
                borderColor: '#32A7E8',
              },
            }}
          >
            All ({allCount})
          </Button>
          <Button
            onClick={() => setActiveFilter('unlocked')}
            sx={{
              bgcolor: activeFilter === 'unlocked' ? '#CEEAF9' : '#FFFFFF',
              border: `1px solid ${
                activeFilter === 'unlocked' ? '#32A7E8' : '#D9D9D9'
              }`,
              fontSize: '12px',
              color: activeFilter === 'unlocked' ? '#000000' : '#454545',
              textTransform: 'capitalize',
              borderRadius: '50px',
              padding: '4px 12px',
              lineHeight: '20px',
              '&:hover': {
                bgcolor: '#CEEAF9',
                borderColor: '#32A7E8',
              },
            }}
          >
            Unlocked ({unlockedCount})
          </Button>
          <Button
            onClick={() => setActiveFilter('locked')}
            sx={{
              bgcolor: activeFilter === 'locked' ? '#CEEAF9' : '#FFFFFF',
              border: `1px solid ${
                activeFilter === 'locked' ? '#32A7E8' : '#D9D9D9'
              }`,
              fontSize: '12px',
              color: activeFilter === 'locked' ? '#000000' : '#454545',
              textTransform: 'capitalize',
              borderRadius: '50px',
              padding: '4px 12px',
              lineHeight: '20px',
              '&:hover': {
                bgcolor: '#CEEAF9',
                borderColor: '#32A7E8',
              },
            }}
          >
            Locked ({lockedCount})
          </Button>
        </div>
        <div
          className="supplierswitch_icon"
          style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
        >
          <FormControlLabel
            control={
              <IOSSwitch
                checked={isSwitchEnabled}
                onChange={handleSwitchToggle}
              />
            }
            label={
              isSwitchEnabled
                ? `${totalSelectedSuppliers} Selected`
                : `${totalSelectedSuppliers} Selected`
            }
            labelPlacement="start"
            style={{
              display: 'flex',
              gap: '8px',
              marginRight: '16px',
              fontSize: '12px',
              color: '#000',
            }}
          />
        </div>
      </Box>

      {!isSwitchEnabled && (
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
              {/* Search Input */}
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

              {/* Supplier List */}
              <List>
                {searchFilteredSuppliers.map((supplier) => (
                  <div key={supplier.id}>
                    <ListItem
                      sx={{
                        alignItems: 'center',
                        mb: 1,
                        // border: '1px solid #d9d9d9',
                        border:
                          selectedDivisions[supplier.id]?.length > 0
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
                        <Checkbox
                          edge="start"
                          checked={
                            selectedDivisions[supplier.id]?.length ===
                              supplier.divisions.length &&
                            selectedDivisions[supplier.id]?.length > 0
                          }
                          indeterminate={
                            selectedDivisions[supplier.id]?.length > 0 &&
                            selectedDivisions[supplier.id]?.length <
                              supplier.divisions.length
                          }
                          onChange={() =>
                            handleCheckboxClick(
                              supplier.id,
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
                            color: '#CCCCCC', // Border color for unchecked state
                            '&.MuiCheckbox-indeterminate': {
                              color: '#32A7E8', // Custom background color for indeterminate
                            },
                            '&.Mui-checked': {
                              color: '#32A7E8', // Background color for checked state
                            },
                            '&.MuiCheckbox-root': {
                              borderRadius: '6px', // Apply border radius
                            },
                          }}
                        />

                        {/* Avatar */}
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: supplier.backgroundColor }}>
                            <img src={SVGS.Map} width={18} />
                          </Avatar>
                        </ListItemAvatar>

                        {/* Supplier Details */}
                        <ListItemText
                          onClick={() => handleToggle(supplier?.id)}
                          style={{ cursor: 'pointer', margin: 0 }}
                          primary={
                            <Typography
                              variant="subtitle1"
                              fontWeight="bold"
                              style={{ marginBottom: '2px' }}
                            >
                              <span className="title">{supplier?.name}</span>
                              <span
                                title={
                                  supplier.isLocked ? 'Locked' : 'Unlocked'
                                }
                              >
                                <span
                                  className="icon"
                                  style={{ marginLeft: '8px' }}
                                >
                                  {supplier.isLocked ? (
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
                              <span className="mobile">
                                +91 {supplier.mobile}
                              </span>
                              <span className="pointer">•</span>
                              <span className="divisionnumber">
                                {supplier.divisions.length} Divisions
                              </span>
                            </Typography>
                          }
                        />

                        {/* Dropdown Icon */}
                        <ListItemSecondaryAction>
                          <IconButton onClick={() => handleToggle(supplier.id)}>
                            {expandedSupplier === supplier.id ? (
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
                      {expandedSupplier === supplier?.id && (
                        <div
                          className="listItems-edit"
                          onClick={() =>
                            setSelectedDivisionsDrowAction(
                              !selectDivisionsDrownAction
                            )
                          }
                        >
                          <span className="listItems-edit-header primary-font-semibold">
                            Edit Divisions
                          </span>
                          <div className="listItems-edit-select">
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
                                Selected Divisions (
                                {selectedDivisions[supplier.id]?.length || 0}/
                                {supplier.divisions.length})
                              </span>
                              {/* <CustomerDetailsTooltip tooltipKey="division" /> */}
                            </div>
                            {selectedDivisions[supplier.id]?.length > 0 && (
                              <span
                                className="clear_division"
                                onClick={() => clearSelections(supplier.id)}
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
                            <div>
                              <Checkbox
                                edge="start"
                                checked={
                                  selectedDivisions[supplier.id]?.length ===
                                    supplier.divisions.length &&
                                  selectedDivisions[supplier.id]?.length > 0
                                }
                                onChange={() =>
                                  handleSelectAllClick(
                                    supplier.id,
                                    supplier.divisions
                                  )
                                }
                                sx={{
                                  color: '#CCCCCC', // Border color for unchecked state
                                  transform: 'scale(0.9)',
                                  '&.MuiCheckbox-indeterminate': {
                                    color: '#32A7E8', // Custom background color for indeterminate
                                  },
                                  '&.Mui-checked': {
                                    color: '#32A7E8', // Background color for checked state
                                  },
                                  '&.MuiCheckbox-root': {
                                    borderRadius: '6px', // Apply border radius
                                  },
                                }}
                              />
                              <span className="primary-font-regular">
                                Select All
                              </span>
                            </div>

                            {supplier.divisions.map((division, index) => {
                              const isSelected = (
                                selectedDivisions[supplier?.id] || []
                              ).some((div) =>
                                division?.code?.includes(div.code)
                              );

                              return (
                                <div key={index}>
                                  <Checkbox
                                    edge="start"
                                    checked={isSelected}
                                    onChange={() =>
                                      handleDivisionClick(supplier.id, division)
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
                                    {division?.name}
                                  </span>
                                </div>
                                // <div
                                //   key={index}
                                //   style={{
                                //     display: 'inline-block',
                                //     padding: '4px 8px',
                                //     border: '1px solid #d9d9d9',
                                //     borderRadius: '50px',
                                //     backgroundColor: isSelected
                                //       ? '#CEEAF9'
                                //       : '#fff',
                                //     cursor: 'pointer',
                                //     color: isSelected ? '#000' : 'inherit',
                                //     borderColor: isSelected
                                //       ? '#32A7E8'
                                //       : '#d9d9d9',
                                //   }}
                                // >
                                //   <span className="item">{division?.name}</span>
                                // </div>
                              );
                            })}
                          </div>
                        </div>
                        {/* <div className="cfa-division-footer-container">
                          <ZoButton
                            label={'Save'}
                            onClick={() => {}}
                            style={{
                              display: 'flex',
                              padding: '4px 8px',
                              justifyContent: 'center',
                              alignItems: 'center',
                              borderRadius: '4px',
                              width: '42px',
                              height: '24px',
                              backgroundColor: '#32A7E8',
                            }}
                          />
                          <ZoButton
                            label={'cancel'}
                            onClick={() => {
                              setSelectedDivisionsDrowAction(false)
                            }}
                            style={{
                              display: 'flex',
                              padding: '4px 8px',
                              justifyContent: 'center',
                              alignItems: 'center',
                              borderRadius: '4px',
                              width: '52px',
                              height: '24px',
                              backgroundColor: 'transparent',
                            }}
                          />
                        </div> */}
                      </div>
                    </ListItem>
                  </div>
                ))}
              </List>
            </>
          )}
        </Box>
      )}
      {/* {isSwitchEnabled && (
        <Box sx={{ textAlign: "center", mt: 2, backgroundColor: '#fff', height: '76vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

          <Typography variant="body1" style={{display:'flex', flexDirection: 'column', gap:'8px', justifyContent:'center', alignItems:'center'}}>
            <img src={SHARED_SVGS.NonSelectIcon} width={52} />
            <span style={{fontSize:'12px', color:'#454545'}}>None Selected</span>
          </Typography>
        </Box>
      )} */}
      {isSwitchEnabled ? (
        totalSelectedSuppliers > 0 ? (
          <Box
            sx={{
              p: 2,
              width: '100%',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '8px',
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 'bold',
                fontFamily: "'Seogoe-UI-VF', sans-serif",
              }}
            >
              Selected Suppliers:
            </Typography>
            <List>
              {Object.entries(selectedDivisions)
                .filter(([_, divisions]) => divisions.length > 0)
                .map(([supplierId, divisions]) => {
                  const supplier = suppliers.find(
                    (sup) => sup.id === parseInt(supplierId)
                  );
                  if (!supplier) return null; // Ensure supplier exists

                  const isLocked = supplier.isLocked ?? divisions.length === 0; // Fallback to divisions logic if `isLocked` is undefined

                  return (
                    <ListItem
                      sx={{
                        alignItems: 'center',
                        mb: 1,
                        // border: '1px solid #d9d9d9',
                        border:
                          selectedDivisions[supplier.id]?.length > 0
                            ? '1px solid #32A7E8'
                            : '1px solid #d9d9d9',
                        borderRadius: '6px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        paddingBottom: '12px',
                      }}
                    >
                      <div className="listitems_data">
                        <Checkbox
                          edge="start"
                          checked={
                            selectedDivisions[supplier.id]?.length ===
                            supplier.divisions.length
                          }
                          indeterminate={
                            selectedDivisions[supplier.id]?.length > 0 &&
                            selectedDivisions[supplier.id]?.length <
                              supplier.divisions.length
                          }
                          onChange={() =>
                            handleCheckboxClick(supplier.id, supplier.divisions)
                          }
                          sx={{
                            color: '#CCCCCC', // Border color for unchecked state
                            '&.MuiCheckbox-indeterminate': {
                              color: '#32A7E8', // Custom background color for indeterminate
                            },
                            '&.Mui-checked': {
                              color: '#32A7E8', // Background color for checked state
                            },
                            '&.MuiCheckbox-root': {
                              borderRadius: '6px', // Apply border radius
                            },
                          }}
                        />

                        {/* Avatar */}
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: supplier.backgroundColor }}>
                            <img src={SVGS.Map} width={18} />
                          </Avatar>
                        </ListItemAvatar>

                        {/* Supplier Details */}
                        <ListItemText
                          onClick={() => handleToggle(supplier?.id)}
                          style={{ cursor: 'pointer' }}
                          primary={
                            <Typography variant="subtitle1" fontWeight="bold">
                              <span className="title">{supplier.name}</span>
                              <span
                                title={
                                  supplier.isLocked ? 'Locked' : 'Unlocked'
                                }
                              >
                                <span
                                  className="icon"
                                  style={{ marginLeft: '8px' }}
                                >
                                  {supplier.isLocked ? (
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
                              <span className="mobile">
                                +91 {supplier.mobile}
                              </span>
                              <span className="pointer">•</span>
                              <span className="divisionnumber">
                                {supplier.divisions.length} Divisions
                              </span>
                            </Typography>
                          }
                        />

                        {/* Dropdown Icon */}
                        <ListItemSecondaryAction>
                          <IconButton onClick={() => handleToggle(supplier.id)}>
                            {expandedSupplier === supplier.id ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )}
                          </IconButton>
                        </ListItemSecondaryAction>
                      </div>

                      {/* Division Data */}
                      <Collapse
                        in={expandedSupplier === supplier.id}
                        timeout="auto"
                        unmountOnExit
                        sx={{
                          '& .division_head_sec': {
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0px',
                            paddingBottom: '12px',
                          },
                          '& .supplier_division_sec': {
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '8px',
                          },
                          '& .division_items': {
                            display: 'inline-block',
                            padding: '4px 8px',
                            border: '1px solid #d9d9d9',
                            borderRadius: '50px',
                            backgroundColor: '#fff',
                            cursor: 'pointer',
                            '&.selected': {
                              backgroundColor: '#CEEAF9',
                              color: '#000',
                              border: '1px solid #32A7E8',
                            },
                          },
                        }}
                      >
                        <div className="division_head_sec">
                          <span className="select-division-title">
                            Select Divisions (
                            {selectedDivisions[supplier.id]?.length || 0}/
                            {supplier.divisions.length})
                          </span>
                          {selectedDivisions[supplier.id]?.length > 0 && (
                            <span
                              className="clear_division"
                              onClick={() => clearSelections(supplier.id)}
                              style={{ cursor: 'pointer', color: '#DD360C' }}
                            >
                              Clear Selection
                            </span>
                          )}
                        </div>
                        <div
                          className="supplier_division_sec"
                          style={{ paddingLeft: 0 }}
                        >
                          <div
                            className={`division_items ${
                              selectedDivisions[supplier.id]?.length ===
                              supplier.divisions.length
                                ? 'selected'
                                : ''
                            }`}
                            onClick={() =>
                              handleSelectAllClick(
                                supplier.id,
                                supplier.divisions
                              )
                            }
                            style={{
                              cursor: 'pointer',
                            }}
                          >
                            Select All
                          </div>
                          {supplier.divisions.map((division, index) => {
                            const isSelected =
                              selectedDivisions[supplier.id]?.includes(
                                division
                              ) || false;

                            return (
                              <div
                                key={index}
                                className={`division_items ${
                                  isSelected ? 'selected' : ''
                                }`}
                                onClick={() =>
                                  handleDivisionClick(supplier.id, division)
                                }
                              >
                                <span className="item">{division?.name}</span>
                              </div>
                            );
                          })}
                        </div>
                      </Collapse>
                    </ListItem>
                  );
                })}
            </List>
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
        )
      ) : (
        <Box
          sx={{
            p: 2,
            width: '100%',
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: '8px',
          }}
        >
          {/* Existing search and supplier list logic */}
        </Box>
      )}
    </div>
  );
};

export default CfaDivision;
