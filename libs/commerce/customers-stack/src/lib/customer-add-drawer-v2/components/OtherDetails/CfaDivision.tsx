import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  Switch,
} from '@mui/material';

import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { styled } from '@mui/system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  CompleteCustomerFormData,
  selectedDivisionList,
  SelectedDivisions,
  Supplier,
} from '../../types';
import { useTranslation } from 'react-i18next';

import { CfaDivisionDropDown } from './cfa-division-drop-down/cfa-division-dropdown';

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

  const [expandedSupplier, setExpandedSupplier] = useState<number | null>(null);

  const [selectDivisionsDrownAction, setSelectedDivisionsDrowAction] =
    useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [localSelectDivision, setLocalSelectDivision] = useState<
    selectedDivisionList[]
  >([]);
  const [divisionsApiResponse, setDivisionApiResponse] = useState<
    selectedDivisionList[]
  >([]);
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
  // const handleTagClick = (id: number) => {
  //   setExpandedSupplier(id);
  //   setLocalSelectDivision(selectedDivisions[id]);
  // };

  // useEffect(() => {
  //   if (inputRef?.current) inputRef.current?.focus();
  // }, [inputRef?.current]);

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

  // Filter suppliers based on the active filter
  const filteredSuppliers = suppliers.filter((supplier) => {
    return true;
  });

  // Filter suppliers based on the search term
  const searchFilteredSuppliers = suppliers;

  // const updateDivisionList = (supplierId: number) => {
  //   if (expandedSupplier === supplierId) {
  //     setSelectedDivisions((prev) => {
  //       return {
  //         ...prev,
  //         [supplierId]: localSelectDivision,
  //       };
  //     });
  //   } else {
  //     setLocalSelectDivision(selectedDivisions[supplierId] || []);
  //   }

  //   setExpandedSupplier(expandedSupplier === supplierId ? null : supplierId);
  //   setSelectedDivisionsDrowAction(false);
  // };

  const deleteDivisionList = (supplierId: number) => {
    if (supplierId) {
      setSelectedDivisions((prev) => {
        const updatedKey = { ...prev };
        delete updatedKey[supplierId];
        return updatedKey;
      });
    }
  };

  // Handle division selection
  const handleDivisionClick = (division: selectedDivisionList) => {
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

    const filteredSelectedDivisions = (
      Object.entries(selectedDivisions) as [string, selectedDivisionList[]][]
    )
      .map(([supplierId, divisions]) => {
        // Find the supplier based on supplierId
        const supplier = suppliers.find(
          (sup) => sup.id === parseInt(supplierId)
        );

        return supplier
          ? {
              divisionCodes: divisions
                ?.filter((division) => allDivisionCodes?.has(division.code)) // filter valid divisions
                ?.map((division) => ({ code: division.code })),
              cfaCode: supplier?.cfaCode,
              salesOrg: '',
            }
          : null;
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    setFormData({
      ...formData,
      allCfa:
        filteredSelectedDivisions.length > 0
          ? filteredSelectedDivisions
          : formData?.allCfa,
    });
  }, [selectedDivisions]);

  const handleSelectAllClick = (
    supplierId: number,
    allDivisions: selectedDivisionList[]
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

  const handleSelectedCfa = (supplierId: number) => {
    if (expandedSupplier === supplierId) {
      setExpandedSupplier(null);
      setSelectedDivisions((prev) => {
        return {
          ...prev,
          [supplierId]: localSelectDivision,
        };
      });
      setSelectedDivisionsDrowAction(false);
    } else {
      setExpandedSupplier(supplierId);
      if (supplierId) setLocalSelectDivision(selectedDivisions[supplierId]);
      setSelectedDivisionsDrowAction(true);
    }
  };

  const handleCheckboxClick = (
    supplierId: number,
    allDivisions: selectedDivisionList[]
  ) => {
    const lengthSelectedDivisions = selectedDivisions[supplierId]?.length > 0;
    setSelectedDivisions((prev) => {
      return {
        ...prev,
        [supplierId]: lengthSelectedDivisions ? [] : allDivisions,
      };
    });
  };

  const totalSelectedSuppliers = useMemo(() => {
    let total = 0;
    for (let key in selectedDivisions) {
      if (selectedDivisions[key]?.length > 0) ++total;
    }
    return total;
  }, [selectedDivisions]);

  const searchFilteredSuppliersRes = isSwitchEnabled
    ? (Object.entries(selectedDivisions) as [string, selectedDivisionList[]][])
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
                              supplier?.id !== undefined &&
                              selectedDivisions[supplier?.id]?.length > 0 &&
                              selectedDivisions[supplier?.id]?.length ===
                                (divisionsAPIResponse?.data?.divisions
                                  ?.length ?? 0)
                            }
                            indeterminate={
                              supplier?.id !== undefined &&
                              selectedDivisions[supplier?.id]?.length > 0 &&
                              selectedDivisions[supplier?.id]?.length <
                                (divisionsAPIResponse?.data?.divisions
                                  ?.length ?? 0)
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
                            if (supplier?.id) handleSelectedCfa(supplier?.id);
                          }}
                        >
                          <Avatar sx={{ bgcolor: supplier?.backgroundColor }}>
                            <img src={SVGS.Map} width={18} />
                          </Avatar>
                        </ListItemAvatar>

                        {/* Supplier Details */}
                        <ListItemText
                          style={{ cursor: 'pointer', margin: 0 }}
                          onClick={() => {
                            if (supplier?.id) handleSelectedCfa(supplier?.id);
                          }}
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
                      <CfaDivisionDropDown
                        isSwitchEnabled={isSwitchEnabled}
                        expandedSupplier={expandedSupplier}
                        supplierId={supplier?.id}
                        setSelectedDivisions={setSelectedDivisions}
                        localSelectDivision={localSelectDivision ?? []}
                        selectedDivisions={selectedDivisions ?? []}
                        selectDivisionsDrownAction={selectDivisionsDrownAction}
                        handleTagClick={() => {}}
                        handleDivisionClick={handleDivisionClick}
                        setExpandedSupplier={setExpandedSupplier}
                        handleSelectAllClick={handleSelectAllClick}
                        setLocalSelectDivision={setLocalSelectDivision}
                        clearSelections={clearSelections}
                      />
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
