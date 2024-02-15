import React, { useContext, useMemo, useState } from 'react';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import {
  Location,
  ProductFormDetails,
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
import { SVGS } from '@zonofi/commerce-design-system';

export const ProductDrawerCfaSection: React.FC<{
  productDetails: ProductFormDetails;
  setFormEdited: (val: boolean) => any;
  setProductDetails: (val: ProductFormDetails) => void;
}> = ({ productDetails, setFormEdited, setProductDetails }) => {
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
    const func = (prevState: ProductFormDetails) => {
      if (prevState?.cfas?.length) {
        const exists = prevState?.cfas?.filter(
          (cfa) => cfa?.id === selectedCfa?.id
        );
        if (exists?.length === 0) {
          return {
            ...prevState,
            cfas: [...prevState?.cfas, selectedCfa],
          };
        } else {
          return prevState;
        }
      } else {
        return {
          ...prevState,
          cfas: [selectedCfa],
        };
      }
    };
    setFormEdited(true);
    setProductDetails(func(productDetails));
  };

  const onDeleteCfa = (id: string) => {
    setFormEdited(true);
    console.log(id);
    setProductDetails({
      ...productDetails,
      cfas: productDetails?.cfas?.filter((cfa) => {
        return cfa?.id !== id;
      }),
    });
  };

  const renderSelectedCfas = useMemo(() => {
    if (productDetails?.division?.value === '') {
      return (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: 16,
              ...theme.fontConfig.regular,
            }}
          >
            Select a Division First
          </span>
        </div>
      );
    }
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: 10,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        {productDetails?.cfas?.map((cfa) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <AvatarNameStatus
                companyName={cfa?.supplierName}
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
  }, [productDetails?.cfas, productDetails?.division, productDetails]);

  const renderCfaSearch = () => {
    if (productDetails?.division?.value === '') {
      return null;
    }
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
          paddingTop: 10,
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 5,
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
                    {productDetails?.cfas?.filter(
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
                          onPress={() => onDeleteCfa(cfa?.id)}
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

  return (
    <>
      {renderCfaSearch()}
      {renderSelectedCfas}
    </>
  );
};

function deepEqual(obj1: any, obj2: any) {
  if (obj1 === obj2) {
    return true;
  }

  if (
    typeof obj1 !== 'object' ||
    obj1 === null ||
    typeof obj2 !== 'object' ||
    obj2 === null
  ) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (let key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}

export function arraysAreEqual(arr1: any[], arr2: any[]) {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (!deepEqual(arr1[i], arr2[i])) {
      return false;
    }
  }

  return true;
}
