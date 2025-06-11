import { CreateSchemeInitialState } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Hoverable,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import { GetString, ZoDatePicker, ZoTimePicker } from '@zonofi/zo-components';
import { Radio } from '@mui/material';
import React from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { useCreateSchemePublish } from './hooks/useCreateSchemePublish';
import './create-scheme-publish.scss';
import dayjs from 'dayjs';

interface CreateSchemePublishProps {
  createSchemeData: CreateSchemeInitialState;
  onChange: (key: string, val: any) => void;
}

export const CreateSchemePublish: React.FC<CreateSchemePublishProps> = ({
  createSchemeData,
  onChange,
}) => {
  const {
    fetchCfasResponse,
    fetchCustomersResponse,
    onOpenCustomerDropdown,
    onOpenCfasDropdown,
    searchVal,
    setSearchVal,
    onSearchCustomers,
    onSearchCfas,
    isInputFocused,
    hideDropdown,
    setIsInputFocused,
    getCustomerData,
    getCfaData,
    columns,
  } = useCreateSchemePublish({ createSchemeData });
  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  return (
    <>
      <div className="create-scheme-form-card">
        <GetString
          text={'Scheme Validity Period'}
          fontSize="14px"
          fontStyle="semibold"
        />
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            width: '100%',
            gap: 8,
          }}
        >
          <div style={{ width: '30%', marginRight: 20 }}>
            <ZoDatePicker
              label={''}
              disablePast
              error={false}
              onChange={(val) => {
                onChange('startDate', val);
              }}
              isRequired={true}
              title={'Activating on'}
              value={createSchemeData?.startDate ?? ''}
              placeholder="DD/MM/YYYY"
              endAdornment={getImageIcon(
                SHARED_SVGS.CalendarIcon,
                '0px',
                '15px'
              )}
              height={38}
              inputFieldProps={{ padding: '8px 10px' }}
              dateFeildStyleProps={{ padding: '8px 10px' }}
            />
          </div>

          <div style={{ width: '30%' }}>
            <ZoDatePicker
              title={'Expiring on'}
              label={''}
              disablePast
              error={false}
              onChange={(val) => {
                onChange('endDate', val);
              }}
              minDate={
                createSchemeData?.startDate
                  ? dayjs(createSchemeData.startDate)
                  : undefined
              }
              height={38}
              isRequired={true}
              value={createSchemeData?.endDate ?? ''}
              placeholder="DD/MM/YYYY"
              endAdornment={getImageIcon(
                SHARED_SVGS.CalendarIcon,
                '0px',
                '15px'
              )}
              inputFieldProps={{ padding: '8px 10px' }}
              dateFeildStyleProps={{ padding: '8px 10px' }}
            />
          </div>
        </div>
      </div>

      <div
        className="create-scheme-form-card"
        style={{ height: '55vh', minHeight: '700px' }}
      >
        <GetString
          text={'Apply scheme for'}
          fontSize="14px"
          fontStyle="semibold"
        />

        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            width: '95%',
          }}
        >
          <Hoverable style={{ width: '44.5%', marginRight: '12%' }}>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  width: '100%',
                  height: 48,
                  ...(createSchemeData.applySchemeFor === 'customers'
                    ? {
                        border: '1.5px solid #32A7E8',
                        backgroundColor: '#ebf6fd',
                      }
                    : {
                        border: hovered
                          ? '1.5px solid #32A7E8'
                          : '1px solid #F0F0F0',
                      }),
                  padding: '0px 12px',
                  borderRadius: 8,

                  cursor: 'pointer',
                }}
                onClick={() => {
                  onChange('applySchemeFor', 'customers');
                }}
              >
                <Radio
                  checked={createSchemeData.applySchemeFor === 'customers'}
                  size="small"
                  value={'customers'}
                  sx={{
                    height: 20,
                    width: 20,
                  }}
                  style={{
                    padding: '0px',
                    color: `${
                      createSchemeData.applySchemeFor !== 'customers'
                        ? '#758195'
                        : '#32A7E8'
                    }`,
                  }}
                />
                <GetString
                  text={'customers'}
                  fontSize="14px"
                  style={{ margin: '0px 0px 4px 4px' }}
                />
              </div>
            )}
          </Hoverable>

          <Hoverable style={{ width: '44.5%' }}>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  width: '100%',
                  ...(createSchemeData.applySchemeFor === 'cfas'
                    ? {
                        border: '1.5px solid #32A7E8',
                        backgroundColor: '#ebf6fd',
                      }
                    : {
                        border: hovered
                          ? '1.5px solid #32A7E8'
                          : '1px solid #F0F0F0',
                      }),
                  height: 48,
                  padding: '0px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  onChange('applySchemeFor', 'cfas');
                }}
              >
                <Radio
                  checked={createSchemeData.applySchemeFor === 'cfas'}
                  size="small"
                  value={'cfas'}
                  sx={{
                    height: 20,
                    width: 20,
                  }}
                  style={{
                    padding: '0px',
                    color: `${
                      createSchemeData.applySchemeFor !== 'cfas'
                        ? '#758195'
                        : '#32A7E8'
                    }`,
                  }}
                />
                <GetString
                  text={'CFAs'}
                  fontSize="14px"
                  style={{ margin: '0px 0px 4px 4px' }}
                />
              </div>
            )}
          </Hoverable>
          {/* <Hoverable style={{ width: '27.5%' }}>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  width: '100%',
                  ...(createSchemeData.applySchemeFor === 'regions'
                    ? {
                        border: '1.5px solid #32A7E8',
                        backgroundColor: '#ebf6fd',
                      }
                    : {
                        border: hovered
                          ? '1.5px solid #32A7E8'
                          : '1px solid #F0F0F0',
                      }),
                  height: 48,
                  padding: '0px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  onChange('applySchemeFor', 'regions');
                }}
              >
                <Radio
                  checked={createSchemeData.applySchemeFor === 'regions'}
                  size="small"
                  value={'regions'}
                  sx={{
                    height: 20,
                    width: 20,
                  }}
                  style={{
                    padding: '0px',
                    color: `${
                      createSchemeData.applySchemeFor !== 'regions'
                        ? '#758195'
                        : '#32A7E8'
                    }`,
                  }}
                />
                <GetString
                  text={'Regions'}
                  fontSize="14px"
                  style={{ margin: '0px 0px 4px 4px' }}
                />
              </div>
            )}
          </Hoverable> */}
        </div>

        <GetString
          text={`Apply scheme to all ${createSchemeData.applySchemeFor} or only to specific ${createSchemeData.applySchemeFor}?`}
          fontSize="12px"
          style={globalStyles.mT20}
        />
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            width: '95%',
          }}
        >
          <Hoverable style={{ width: '44.5%' }}>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  width: '100%',
                  height: 48,
                  ...(!createSchemeData?.isSpecific
                    ? {
                        border: '1.5px solid #32A7E8',
                        backgroundColor: '#ebf6fd',
                      }
                    : {
                        border: hovered
                          ? '1.5px solid #32A7E8'
                          : '1px solid #F0F0F0',
                      }),
                  padding: '0px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  onChange('isSpecific', false);
                }}
              >
                <Radio
                  checked={!createSchemeData?.isSpecific}
                  size="small"
                  value={`Apply to all ${createSchemeData.applySchemeFor}`}
                  sx={{
                    height: 20,
                    width: 20,
                  }}
                  style={{
                    padding: '0px',
                    color: `${
                      createSchemeData.isSpecific ? '#758195' : '#32A7E8'
                    }`,
                  }}
                />
                <GetString
                  text={`Apply to all ${createSchemeData.applySchemeFor}`}
                  fontSize="14px"
                  style={{ margin: '0px 0px 4px 4px' }}
                />
              </div>
            )}
          </Hoverable>

          <Hoverable style={{ width: '44.5%' }}>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  width: '100%',
                  height: 48,
                  ...(createSchemeData?.isSpecific
                    ? {
                        border: '1.5px solid #32A7E8',
                        backgroundColor: '#ebf6fd',
                      }
                    : {
                        border: hovered
                          ? '1.5px solid #32A7E8'
                          : '1px solid #F0F0F0',
                      }),
                  padding: '0px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  onChange('isSpecific', true);
                }}
              >
                <Radio
                  checked={createSchemeData.isSpecific}
                  size="small"
                  value={`Apply to specific ${createSchemeData.applySchemeFor}`}
                  sx={{
                    height: 20,
                    width: 20,
                  }}
                  style={{
                    padding: '0px',
                    color: `${
                      !createSchemeData.isSpecific ? '#758195' : '#32A7E8'
                    }`,
                  }}
                />
                <GetString
                  text={`Apply to specific ${createSchemeData.applySchemeFor}`}
                  fontSize="14px"
                  style={{ margin: '0px 0px 4px 4px' }}
                />
              </div>
            )}
          </Hoverable>
        </div>

        {createSchemeData.isSpecific ? (
          <>
            <div className="scheme-divider" />
            <GetString
              text={`Search and select the ${createSchemeData.applySchemeFor}`}
              fontSize="14px"
              fontStyle="semibold"
            />
          </>
        ) : null}

        <div className="create-scheme-add-drawer">
          {createSchemeData.isSpecific && (
            <>
              {createSchemeData.applySchemeFor === 'customers' && (
                <>
                  <div className="scheme-drawer-search">
                    <img src={SVGS.Search} />
                    <input
                      type="text"
                      value={searchVal}
                      placeholder="Search with Customer name or code"
                      onChange={(e) => {
                        onSearchCustomers(e?.target?.value);
                      }}
                      onFocus={onOpenCustomerDropdown}
                      className="primary-font-regular"
                    />
                    {!hideDropdown && (
                      <img
                        src={SHARED_SVGS.CrossIcon}
                        onClick={() => {
                          setSearchVal('');
                          setIsInputFocused(false);
                        }}
                      />
                    )}
                    <div
                      className={`scheme-drawer-search-dropdown primary-font-regular ${
                        hideDropdown && ' hide-dropdown'
                      }`}
                    >
                      {fetchCustomersResponse?.isLoading ? (
                        <div className="scheme-drawer-search-dropdown-loading primary-font-regular">
                          <span>Loading...</span>
                        </div>
                      ) : fetchCustomersResponse?.data?.customers?.length ===
                        0 ? (
                        <div className="scheme-drawer-search-dropdown-empty primary-font-regular">
                          <span>No result found</span>
                        </div>
                      ) : (
                        fetchCustomersResponse?.data?.customers?.map(
                          (option) => {
                            const isSelected =
                              createSchemeData?.customers?.filter(
                                (val) => val?.id === option?.id
                              )?.length !== 0;
                            return (
                              <div
                                className="scheme-drawer-search-card"
                                onClick={() => {
                                  const currentCustomers =
                                    createSchemeData?.customers || [];
                                  const updatedCustomers = isSelected
                                    ? currentCustomers.filter(
                                        (customer) =>
                                          customer?.id !== option?.id
                                      )
                                    : [...currentCustomers, option];

                                  onChange('customers', updatedCustomers);
                                }}
                              >
                                <div>
                                  <div className="scheme-drawer-search-card-heading">
                                    <span className="scheme-drawer-search-card-sku primary-font-regular">
                                      Code: {option?.distributorCode || '-'}
                                    </span>
                                    <span className="scheme-drawer-search-card-status primary-font-regular"></span>
                                  </div>
                                  <span className="scheme-drawer-search-card-name primary-font-regular">
                                    {option?.companyName || '-'}
                                  </span>
                                </div>
                                <div className="scheme-drawer-search-card-select">
                                  {isSelected ? (
                                    <img src={SVGS.Checked} />
                                  ) : (
                                    <img src={SVGS.DefaultCheck} />
                                  )}
                                </div>
                              </div>
                            );
                          }
                        )
                      )}
                    </div>
                  </div>
                  {fetchCustomersResponse?.data?.customers &&
                    fetchCustomersResponse?.data?.customers?.length > 0 &&
                    !hideDropdown && (
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          height: '100vh',
                          width: '100vw',
                        }}
                        onClick={() => {
                          setSearchVal('');
                          setIsInputFocused(false);
                        }}
                      />
                    )}
                </>
              )}
              {createSchemeData.applySchemeFor === 'customers' &&
                createSchemeData?.customers?.length > 0 && (
                  <div className="scheme-drawer-block">
                    <AllInclusiveTable
                      columns={columns}
                      data={getCustomerData(
                        createSchemeData?.customers || [],
                        (item: any) =>
                          onChange('customers', [
                            // eslint-disable-next-line no-unsafe-optional-chaining
                            ...createSchemeData?.customers?.filter(
                              (customer) => customer?.id !== item?.id
                            ),
                          ])
                      )}
                      customStyles={{
                        borderBottom: '1px solid #EEEFF2',
                        backgroundColor: '#fff',
                        fontSize: '14px',
                      }}
                      tableContainerStyles={{
                        border: '1px solid #D9D9D9',
                        borderTopWidth: '0px',
                        borderRadius: 8,
                      }}
                      wrapperClassName={'fixActionColumn custom-table'}
                    />
                  </div>
                )}
              {createSchemeData.applySchemeFor === 'cfas' && (
                <>
                  <div className="scheme-drawer-search">
                    <img src={SVGS.Search} />
                    <input
                      type="text"
                      value={searchVal}
                      placeholder="Search with CFA name or mobile number"
                      onChange={(e) => onSearchCfas(e?.target?.value)}
                      onFocus={onOpenCfasDropdown}
                      className="primary-font-regular"
                    />
                    {!hideDropdown && (
                      <img
                        src={SHARED_SVGS.CrossIcon}
                        onClick={() => {
                          setSearchVal('');
                          setIsInputFocused(false);
                        }}
                      />
                    )}
                    <div
                      className={`scheme-drawer-search-dropdown primary-font-regular ${
                        hideDropdown && ' hide-dropdown'
                      }`}
                    >
                      ,
                      {fetchCfasResponse?.isLoading ? (
                        <div className="scheme-drawer-search-dropdown-loading primary-font-regular">
                          <span>Loading...</span>
                        </div>
                      ) : fetchCfasResponse?.data?.cfas?.length === 0 ? (
                        <div className="scheme-drawer-search-dropdown-empty primary-font-regular">
                          <span>No result found</span>
                        </div>
                      ) : (
                        fetchCfasResponse?.data?.cfas?.map((option) => {
                          const isSelected =
                            createSchemeData?.cfas?.filter(
                              (val) => val?.id === option?.id
                            )?.length !== 0;
                          return (
                            <div
                              className="scheme-drawer-search-card"
                              onClick={() => {
                                const currentCFAs =
                                  createSchemeData?.cfas || [];
                                const updatedCFAs = isSelected
                                  ? currentCFAs.filter(
                                      (cfa) => cfa?.id !== option?.id
                                    )
                                  : [...currentCFAs, option];

                                onChange('cfas', updatedCFAs);
                              }}
                            >
                              <div>
                                <div className="scheme-drawer-search-card-heading">
                                  <span className="scheme-drawer-search-card-sku">
                                    Code:{' '}
                                    {option?.fulfillmentLocationCode || '-'}
                                  </span>
                                  <span className="scheme-drawer-search-card-status"></span>
                                </div>
                                <span className="scheme-drawer-search-card-name">
                                  {option?.supplierName || '-'}
                                </span>
                              </div>
                              <div className="scheme-drawer-search-card-select">
                                {isSelected ? (
                                  <img src={SVGS.Checked} />
                                ) : (
                                  <img src={SVGS.DefaultCheck} />
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {fetchCfasResponse?.data?.cfas &&
                    fetchCfasResponse?.data?.cfas?.length > 0 &&
                    !hideDropdown && (
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          height: '100vh',
                          width: '100vw',
                        }}
                        onClick={() => {
                          setSearchVal('');
                          setIsInputFocused(false);
                        }}
                      />
                    )}
                </>
              )}

              {createSchemeData.applySchemeFor === 'cfas' &&
                createSchemeData?.cfas?.length > 0 && (
                  <div className="scheme-drawer-block">
                    <AllInclusiveTable
                      columns={columns}
                      data={getCfaData(createSchemeData?.cfas || [], (item) =>
                        onChange('cfas', [
                          ...createSchemeData?.cfas?.filter(
                            (cfa) => cfa?.id !== item?.id
                          ),
                        ])
                      )}
                      customStyles={{
                        borderBottom: '1px solid #EEEFF2',
                        backgroundColor: '#fff',
                        fontSize: '14px',
                      }}
                      tableContainerStyles={{
                        border: '1px solid #D9D9D9',
                        borderTopWidth: '0px',
                        borderRadius: 8,
                      }}
                      wrapperClassName={'fixActionColumn custom-table'}
                    />
                  </div>
                )}
            </>
          )}
        </div>
      </div>
    </>
  );
};
