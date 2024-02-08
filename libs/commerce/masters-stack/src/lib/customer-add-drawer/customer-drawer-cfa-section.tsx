import {
  CustomerSearchCFA,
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
import React, { useContext, useMemo, useState } from 'react';
import Icon from 'react-native-easy-icon';

export const CustomerDrawerCfaSection: React.FC<{
  selectedCfas: CustomerSearchCFA[];
}> = ({ selectedCfas }) => {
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
    // setFormEdited(true);
  };

  const renderCfaSearch = () => {
    return (
      <div
        style={{
          height: 35,
          borderBottomColor: '#00000029',
          borderBottomWidth: 1,
          borderBottomStyle: 'solid',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        <input
          type="text"
          placeholder="Add atleast one CFA to this product"
          onChange={(e) => {
            onCfaSearch(e.target.value);
            setCfaSearchKey(e.target.value);
          }}
          value={cfaSearchKey}
          style={{
            width: '100%',
            border: 'none',
            fontSize: 15,
            ...theme.fontConfig.regular,
          }}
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
          style={{ marginRight: 10 }}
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
          {cfaSearchAPIResponse?.isLoading ? (
            <LoadingSpinner
              size={'small'}
              containerStyle={{ flex: 1, height: '100%' }}
            />
          ) : (
            cfaSearchAPIResponse?.data?.cfas?.map((cfa) => {
              return (
                <div
                  key={cfa?.id}
                  onClick={() => onSelectCfa(cfa)}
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
                    companyName={cfa?.supplierName}
                    onClick={() => {}}
                    profilePic={''}
                    textOverflowLimit={40}
                    status={cfa?.fulfillmentLocationCode}
                    isHyperLink={false}
                  />
                  <div>
                    {selectedCfas?.filter(
                      (selectedCfa) => selectedCfa?.id === cfa?.id
                    )?.length !== 0 ? (
                      <span
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: theme.status.success,
                          fontSize: 14,
                          display: 'flex',
                        }}
                      >
                        Added
                        <Icon
                          name="delete"
                          type="antdesign"
                          size={14}
                          style={{ marginLeft: 4 }}
                          color={colors.persianRed.color}
                        />
                      </span>
                    ) : (
                      <span
                        onClick={() => onSelectCfa(cfa)}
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
        {selectedCfas?.map((cfa) => {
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
                Added
                <Icon
                  name="delete"
                  type="antdesign"
                  size={14}
                  style={{ marginLeft: 4 }}
                  color={colors.persianRed.color}
                />
              </span>
            </div>
          );
        })}
      </div>
    );
  }, [selectedCfas]);

  return (
    <div
      style={{
        flex: 1,
        borderBottom: '1px solid #00000029',
        margin: 20,
        marginTop: 8,
      }}
    >
      {renderCfaSearch()}
      {renderSelectedCfas}
    </div>
  );
};
