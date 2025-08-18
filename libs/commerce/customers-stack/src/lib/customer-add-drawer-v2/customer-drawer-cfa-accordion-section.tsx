import React, { useContext, useState, useEffect } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import './customer-add-drawer.scss';
import {
  CustomerSearchCFA,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  Location,
  DivisionDaum,
  CustomerFormDetails,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  globalStyles,
  Avatar,
  ThemeContext,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import _ from 'lodash';
import { Autocomplete, InputAdornment, TextField } from '@mui/material';

interface CustomerDrawerCfaAccordionSectionProps {
  cfaDivisions: CustomerSearchCFA[];
  setFormEdited: (val: boolean) => any;
  customerDetails?: CustomerFormDetails;
  setCustomerDetails: (val: CustomerFormDetails) => void;
}

export const CustomerDrawerCfaAccordionSection: React.FC<
  CustomerDrawerCfaAccordionSectionProps
> = ({ cfaDivisions, setFormEdited, customerDetails, setCustomerDetails }) => {
  const [expandedCfaIds, setExpandedDivisionIds] = useState<string[]>([]);
  const theme = useContext(ThemeContext).theme;
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [openModal, setOpenModal] = useState(false);

  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);
  const [searchKey, setSearchKey] = useState('');
  console.log(searchKey, 'return the searchKey');

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  useEffect(() => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchKey,
    });
    if (searchKey === '') {
      divisionsAPI({
        workspaceId: selectedPrincipal?.sellerId,
        sortBy: 'createdDate',
      });
    }
  }, [searchKey]);

  const onOpenCFADropdown = () => {
    setOpenModal(true);
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: '',
    });
  };

  const onDeleteCfa = (id: string) => {
    setFormEdited(true);
    const filteredData = customerDetails?.cfa?.filter((cfa) => {
      return cfa?.id !== id;
    });
    setCfaDivisionData(cfaDivisionData?.filter((x) => x?.id !== id));
    setCustomerDetails({
      ...customerDetails,
      cfa: filteredData,
    });
  };

  const renderDivisionsData = () => {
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
    return divisionsData ?? [];
  };

  const onSelectCfa = (selectedCfaId: string) => {
    setFormEdited(true);
    const selectedCfa = cfaSearchAPIResponse?.data?.cfas?.find((cfa) => {
      return cfa?.id === selectedCfaId;
    });
    setExpandedDivisionIds([...expandedCfaIds, selectedCfaId]);
    if (selectedCfa) {
      const updatedData = {
        ...selectedCfa,
        divisionData: renderDivisionsData(),
      };
      setCfaDivisionData([...cfaDivisionData, updatedData]);
      const updatedCfas = {
        cfaCode: selectedCfa?.fulfillmentLocationCode,
        divisions: renderDivisionsData(),
        id: selectedCfa?.id,
        name: selectedCfa?.supplierName,
        salesOrg: '',
      };
      if (customerDetails?.cfa) {
        const cfaData = customerDetails?.cfa ?? [];
        setCustomerDetails({
          ...customerDetails,
          cfa: [...cfaData, updatedCfas],
        });
      }
    }
    setOpenModal(false);
  };

  useEffect(() => {
    if (
      cfaSearchAPIResponse?.data?.cfas &&
      cfaSearchAPIResponse?.isSuccess &&
      divisionsAPIResponse?.data?.divisions &&
      divisionsAPIResponse?.isSuccess
    ) {
      const cfaIds = cfaDivisions?.map((x) => x?.id);
      const filteredData: Location[] = cfaSearchAPIResponse?.data?.cfas
        ?.filter((x) => cfaIds?.includes(x?.id))
        ?.map((location: Location) => {
          const selectedDivisionsIds = cfaDivisions
            ?.find((y) => y?.id === location?.id)
            ?.divisions?.map((z) => z?.id)
            ?.filter((z) => !_.isUndefined(z));

          const filteredDivisionData = renderDivisionsData()?.map((x) => {
            if (selectedDivisionsIds?.includes(x?.id)) {
              return {
                ...x,
                isAssignedToCustomer: true,
              };
            } else {
              return {
                ...x,
                isAssignedToCustomer: false,
              };
            }
          });
          const uniqueDivisionData: DivisionDaum[] = Object.values(
            filteredDivisionData.reduce(
              (acc: { [key: string]: DivisionDaum }, obj: DivisionDaum) => {
                acc[obj?.id] = obj;
                return acc;
              },
              {} as Record<string, DivisionDaum>,
            ),
          );
          return {
            ...location,
            divisionData: uniqueDivisionData,
          };
        });
      setCfaDivisionData(filteredData);
    }
  }, [cfaSearchAPIResponse, divisionsAPIResponse]);

  const renderCustomerCfa = (data: Location) => {
    const totalDivisionCount = data?.divisionData?.length;
    const assignedDivisionsCount = data?.divisionData?.filter(
      (x) => x?.isAssignedToCustomer,
    )?.length;
    const isExtended = expandedCfaIds?.includes(data?.id);

    const expandToggle = () => {
      if (isExtended) {
        setExpandedDivisionIds(expandedCfaIds?.filter((x) => x !== data?.id));
      } else {
        setExpandedDivisionIds([...expandedCfaIds, data?.id]);
      }
    };
    const clickAllDivisions = () => {
      setFormEdited(true);

      let newCfaDivisions: Location[] = [];
      if (totalDivisionCount === assignedDivisionsCount) {
        newCfaDivisions = cfaDivisionData?.map((x) => {
          if (data?.id === x?.id) {
            return {
              ...x,
              divisionData: x?.divisionData?.map((y) => ({
                ...y,
                isAssignedToCustomer: false,
              })),
            };
          } else {
            return x;
          }
        });
      } else {
        newCfaDivisions = cfaDivisionData?.map((x) => {
          if (data?.id === x?.id) {
            return {
              ...x,
              divisionData: x?.divisionData?.map((y) => ({
                ...y,
                isAssignedToCustomer: true,
              })),
            };
          } else {
            return x;
          }
        });
      }

      if (customerDetails?.cfa) {
        const cfaData = customerDetails?.cfa ?? [];
        const updatedCfaData = cfaData?.map((cfa) => {
          if (cfa?.id === data?.id) {
            const selectedDivisions =
              newCfaDivisions?.find((x) => x?.id === cfa?.id)?.divisionData ??
              [];
            const filteredData = selectedDivisions?.map((division) => ({
              id: division?.id,
              name: division?.name,
              code: division?.code,
              isActive: division?.isActive,
            }));
            return {
              ...cfa,
              divisions: filteredData,
            };
          } else {
            return cfa;
          }
        });
        setCustomerDetails({
          ...customerDetails,
          cfa: updatedCfaData,
        });
      }
      setCfaDivisionData(newCfaDivisions);
    };
    return (
      <li className="customer-drawer-cfa-section-ul-list-item">
        <div className="customer-drawer-cfa-section-ul-list-top-container">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcFlexStart,
              cursor: 'pointer',
              width: '90%',
            }}
            onClick={expandToggle}
          >
            <Avatar
              profileUrl={SVGS.CfaDivision}
              title={data?.supplierName}
              cfa={true}
              emoji={SVGS.CfaDivision}
              size={32}
            />
            <div
              style={{
                ...globalStyles.mL10,
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <div
                style={theme.fontConfig.semiBold}
                className="comms-font-size-regular"
              >
                {data?.supplierName}
              </div>
              <div
                style={{
                  ...theme.fontConfig.semiBold,
                  opacity: 0.6,
                  fontSize: 12,
                }}
                className="comms-font-size-regular"
              >{`${assignedDivisionsCount} of ${totalDivisionCount} divisions assigned`}</div>
            </div>
          </div>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <div
              style={{ cursor: 'pointer' }}
              onClick={() => onDeleteCfa(data?.id)}
            >
              <CustomSvg
                svg={SVGS.DeleteIcon}
                colors={{
                  fill: '#808285',
                }}
                height={25}
                width={25}
              />
            </div>

            <img
              src={isExtended ? SHARED_SVGS.ArrowDown : SHARED_SVGS.ArrowUp}
              alt=""
              style={{ height: 18, cursor: 'pointer', ...globalStyles.mL10 }}
              onClick={expandToggle}
            />
          </div>
        </div>
        {isExtended && data?.divisionData?.length > 0 && (
          <>
            <div
              style={{
                backgroundColor: '#DCDFE4',
                height: 1,
                ...globalStyles.mT6,
              }}
            />
            <ul className="customer-drawer-cfa-division-section-ul-list">
              <li className="customer-drawer-cfa-division-section-list-item">
                <img
                  src={
                    assignedDivisionsCount === totalDivisionCount
                      ? SHARED_SVGS.CheckBoxBlueSVG
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  onClick={clickAllDivisions}
                  className="customer-drawer-cfa-division-section-check-box"
                  alt=""
                />
                <div
                  style={{ ...theme.fontConfig.regular, cursor: 'pointer' }}
                  className="comms-font-size-regular"
                  onClick={clickAllDivisions}
                >
                  All Divisions
                </div>
              </li>
              {data?.divisionData?.map((division) => {
                const alreadyAdded = division?.isAssignedToCustomer;

                const onSelectDivision = () => {
                  setFormEdited(true);
                  let newCfaDivisions: Location[] = [];
                  if (alreadyAdded) {
                    newCfaDivisions = cfaDivisionData?.map((x) => {
                      if (x?.id === data?.id) {
                        return {
                          ...x,
                          divisionData: x?.divisionData?.map((y) =>
                            y?.id === division?.id
                              ? { ...y, isAssignedToCustomer: false }
                              : y,
                          ),
                        };
                      } else {
                        return x;
                      }
                    });
                  } else {
                    newCfaDivisions = cfaDivisionData?.map((x) => {
                      if (x?.id === data?.id) {
                        return {
                          ...x,
                          divisionData: x?.divisionData?.map((y) =>
                            y?.id === division?.id
                              ? { ...y, isAssignedToCustomer: true }
                              : y,
                          ),
                        };
                      } else {
                        return x;
                      }
                    });
                  }
                  const selectedDivisions =
                    newCfaDivisions
                      ?.find((x) => x?.id === data?.id)
                      ?.divisionData?.filter((y) => y?.isAssignedToCustomer) ??
                    [];
                  if (customerDetails?.cfa) {
                    const cfaData = customerDetails?.cfa ?? [];
                    const updatedCfaData = cfaData?.map((cfa) => {
                      if (cfa?.id === data?.id) {
                        const filteredData = selectedDivisions?.map(
                          (division) => ({
                            id: division?.id,
                            name: division?.name,
                            code: division?.code,
                            isActive: division?.isActive,
                          }),
                        );
                        return {
                          ...cfa,
                          divisions: filteredData,
                        };
                      } else {
                        return cfa;
                      }
                    });
                    setCustomerDetails({
                      ...customerDetails,
                      cfa: updatedCfaData,
                    });
                  }
                  setCfaDivisionData(newCfaDivisions);
                };
                return (
                  <li className="customer-drawer-cfa-division-section-list-item">
                    <img
                      src={
                        alreadyAdded
                          ? SHARED_SVGS.CheckBoxBlueSVG
                          : SHARED_SVGS.CheckBoxDefault
                      }
                      className="customer-drawer-cfa-division-section-check-box"
                      alt=""
                      onClick={() => {
                        onSelectDivision();
                      }}
                    />
                    <div
                      style={{ ...theme.fontConfig.regular, cursor: 'pointer' }}
                      className="comms-font-size-regular"
                      onClick={onSelectDivision}
                    >
                      {division?.name}
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </li>
    );
  };

  const startAdornment = (
    <InputAdornment position="start">
      <img src={SVGS.Search} alt="" />
    </InputAdornment>
  );

  return (
    <div className="customer-drawer-cfa-section">
      <Autocomplete
        disablePortal
        id={'cfa'}
        open={openModal}
        options={
          cfaSearchAPIResponse?.isFetching
            ? []
            : cfaSearchAPIResponse?.data?.cfas?.map((searchedCfa) => {
                return {
                  label: searchedCfa?.supplierName,
                  value: searchedCfa?.id,
                  totalDivisions:
                    divisionsAPIResponse?.data?.divisions?.length ?? 0,
                };
              }) || []
        }
        onOpen={() => onOpenCFADropdown()}
        onClose={() => setOpenModal(false)}
        style={{
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label={''}
            onChange={(e) => setSearchKey(e.target.value)}
            placeholder={'Search to add CFA'}
            inputProps={{
              ...params.inputProps,
              style: { fontSize: 13 },
              sx: {
                '::placeholder': {
                  color: '#758195',
                  opacity: 1,
                },
              },
            }}
            InputLabelProps={{
              ...params.InputLabelProps,
              style: {
                fontSize: 13,
              },
            }}
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            InputProps={{
              ...params.InputProps,
              sx: {
                borderRadius: '4px',
                height: '36px',
                borderColor: '#626F86',
              },
              startAdornment: startAdornment,
              endAdornment: null,
            }}
          />
        )}
        loading={cfaSearchAPIResponse?.isFetching}
        renderOption={(props, option) => {
          return (
            <div
              key={props?.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 5,
                paddingLeft: 10,
                paddingRight: 10,
              }}
            >
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenterJcFlexStart,
                  cursor: 'pointer',
                  width: '90%',
                }}
              >
                <Avatar
                  profileUrl={SVGS.CfaDivision}
                  title={option?.label}
                  cfa={true}
                  emoji={SVGS.CfaDivision}
                  size={32}
                />
                <div
                  style={{
                    ...globalStyles.mL10,
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColumn,
                  }}
                >
                  <div
                    style={theme.fontConfig.semiBold}
                    className="comms-font-size-regular"
                  >
                    {option?.label}
                  </div>
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                      opacity: 0.6,
                      fontSize: 12,
                    }}
                    className="comms-font-size-regular"
                  >{`${option?.totalDivisions} Divisions`}</div>
                </div>
              </div>

              <div>
                {customerDetails?.cfa?.filter(
                  (selectedCfa) => selectedCfa?.id === option?.value,
                )?.length !== 0 ? (
                  <span
                    style={{
                      ...theme.fontConfig.semiBold,
                      color: theme.status.success,
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={SVGS.Approval}
                      style={{
                        marginRight: 6,
                      }}
                      alt=""
                    />
                    Assigned
                    <div
                      style={{
                        cursor: 'pointer',
                        ...globalStyles.mL4,
                        ...globalStyles.mR4,
                      }}
                      onClick={() => {
                        onDeleteCfa(option?.value);
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.DeleteIcon}
                        colors={{
                          fill: '#808285',
                        }}
                        height={25}
                        width={25}
                      />
                    </div>
                  </span>
                ) : (
                  <div
                    onClick={() => onSelectCfa(option?.value)}
                    style={{
                      ...theme.fontConfig.semiBold,
                      color: '#33A7E8',
                      cursor: 'pointer',
                      fontSize: 14,
                      margin: 0,
                      minWidth: 70,
                      alignSelf: 'flex-end',
                    }}
                  >
                    + Assign
                  </div>
                )}
              </div>
            </div>
          );
        }}
      />

      <ul className="customer-drawer-cfa-section-ul-list">
        {cfaDivisionData?.map((data) => renderCustomerCfa(data))}
      </ul>
    </div>
  );
};
