import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomerFormDetails,
  Location,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AvatarNameStatus,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import Icon from 'react-native-easy-icon';

export const CustomerDrawerCfaSection: React.FC<{
  setFormEdited: (val: boolean) => any;
  customerDetails: CustomerFormDetails;
  setCustomerDetails: (val: CustomerFormDetails) => void;
}> = ({ setFormEdited, customerDetails, setCustomerDetails }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [cfaSearchKey, setCfaSearchKey] = useState('');

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const onCfaSearch = (searchedKey: string) => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchedKey,
    });
  };

  const onSelectCfa = (selectedCfa: Location) => {
    setFormEdited(true);
    console.log(selectedCfa);
    let updatedCfas = [...customerDetails?.cfa];
    updatedCfas?.push({
      cfaCode: selectedCfa?.fulfillmentLocationCode,
      divisions: selectedCfa?.divisionData,
      id: selectedCfa?.id,
      name: selectedCfa?.supplierName,
      salesOrg: '',
    });
    setCustomerDetails({ ...customerDetails, cfa: updatedCfas });
  };

  const onDeleteCfa = (id: string) => {
    setFormEdited(true);
    console.log(id);
    let updatedCfas = customerDetails?.cfa?.filter((cfa) => {
      cfa?.id !== id;
    });
    setCustomerDetails({ ...customerDetails, cfa: updatedCfas });
  };

  const renderCfaSearch = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            border: '1px solid #00000029',
            borderRadius: 10,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            position: 'relative',
            padding: '14px 16px',
          }}
        >
          <input
            type="text"
            placeholder="Search & Add atleast one CFA to this customer"
            onChange={(e) => {
              onCfaSearch(e.target.value);
              setCfaSearchKey(e.target.value);
            }}
            value={cfaSearchKey}
            style={{
              width: '100%',
              border: 'none',
              fontSize: 13,
              padding: 0,
              ...theme.fontConfig.regular,
            }}
            disabled={customerDetails?.division?.value?.length === 0}
          />
          {cfaSearchKey ? (
            <Icon
              type={'antdesign'}
              name={'close'}
              color={theme.text.primary}
              size={20}
              style={{ marginRight: 5 }}
              onPress={() => {
                setCfaSearchKey('');
              }}
            />
          ) : null}
          <Icon
            type={'feather'}
            name={'search'}
            size={20}
            color={colors.gray.primary}
          />
          <div
            style={{
              display: isEmpty(cfaSearchKey) ? 'none' : 'block',
              flex: 1,
              position: 'absolute',
              top: '100%',
              border: '1px solid #C9CCD680',
              borderRadius: 4,
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
              height: '35vh',
              width: '90%',
              backgroundColor: colors.white.color,
              overflowY: 'auto',
              zIndex: 1,
            }}
          >
            {cfaSearchAPIResponse?.isFetching ? (
              <LoadingSpinner
                size={'small'}
                containerStyle={{ flex: 1, height: '100%' }}
              />
            ) : (
              cfaSearchAPIResponse?.data?.cfas?.map((searchedCfa) => {
                return (
                  <div
                    key={searchedCfa?.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: 10,
                      paddingLeft: 15,
                      paddingRight: 15,
                    }}
                  >
                    <AvatarNameStatus
                      companyName={searchedCfa?.supplierName}
                      onClick={() => {}}
                      profilePic={''}
                      textOverflowLimit={40}
                      status={searchedCfa?.fulfillmentLocationCode}
                      isHyperLink={false}
                    />
                    <div>
                      {customerDetails?.cfa?.filter(
                        (selectedCfa) => selectedCfa?.id === searchedCfa?.id
                      )?.length !== 0 ? (
                        <span
                          style={{
                            ...theme.fontConfig.semiBold,
                            color: theme.status.success,
                            fontSize: 14,
                            display: 'flex',
                          }}
                        >
                          <img
                            src={SVGS.Approval}
                            style={{
                              marginRight: 6,
                            }}
                          />
                          Added
                          <Icon
                            name="delete"
                            type="antdesign"
                            size={14}
                            style={{ marginHorizontal: 6 }}
                            color={colors.persianRed.color}
                            onPress={() => onDeleteCfa(searchedCfa?.id)}
                          />
                        </span>
                      ) : (
                        <span
                          onClick={() => onSelectCfa(searchedCfa)}
                          style={{
                            ...theme.fontConfig.semiBold,
                            color: '#33A7E8',
                            cursor: 'pointer',
                            fontSize: 14,
                          }}
                        >
                          + Add
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        {customerDetails?.division?.value?.length === 0 ? (
          <span
            style={{
              fontSize: 13,
              marginTop: 8,
              marginLeft: 14,
              color: 'rgb(170, 170, 170)',
              ...theme.fontConfig.regular,
            }}
          >
            Select a division first to add CFA
          </span>
        ) : null}
      </div>
    );
  };

  const renderSelectedCfas = useMemo(() => {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: 10,
        }}
      >
        {customerDetails?.cfa?.map((cfa) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <AvatarNameStatus
                companyName={cfa?.name}
                onClick={() => {}}
                profilePic={''}
                textOverflowLimit={40}
                status={''}
                isHyperLink={false}
                rootStyle={{
                  marginTop: 10,
                  marginBottom: 10,
                  display: 'flex',
                }}
              />
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: theme.status.success,
                  fontSize: 14,
                  display: 'flex',
                }}
              >
                <img
                  src={SVGS.Approval}
                  style={{
                    marginRight: 6,
                  }}
                />
                Added
                <Icon
                  name="delete"
                  type="antdesign"
                  size={14}
                  style={{ marginLeft: 6 }}
                  color={colors.persianRed.color}
                  onPress={() => onDeleteCfa(cfa?.id)}
                />
              </span>
            </div>
          );
        })}
      </div>
    );
  }, [customerDetails]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        borderTop: '1px solid #00000029',
        paddingTop: 10,
      }}
    >
      {renderCfaSearch()}
      {renderSelectedCfas}
    </div>
  );
};
