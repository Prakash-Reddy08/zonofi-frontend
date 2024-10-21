import React, { useContext, useMemo } from 'react';
import Icon from 'react-native-easy-icon';
import {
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
import { Autocomplete, TextField } from '@mui/material';

export const ProductDrawerCfaSection: React.FC<{
  productDetails: ProductFormDetails;
  setFormEdited: (val: boolean) => any;
  setProductDetails: (val: ProductFormDetails) => void;
}> = ({ productDetails, setFormEdited, setProductDetails }) => {
  console.log('Product Details I am product product details', productDetails);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const onSelectCfa = (selectedCfaId: string) => {
    setFormEdited(true);
    console.log(selectedCfaId);
    const selectedCfa = cfaSearchAPIResponse?.data?.cfas?.find((cfa) => {
      return cfa?.id === selectedCfaId;
    });
    if (selectedCfa && productDetails?.cfas) {
      setProductDetails({
        ...productDetails,
        cfas: [...productDetails?.cfas, { ...selectedCfa, minOrderQty: 1 }],
      });
    }
  };

  const onUpdateMOQ = (moqValue: number, selectedCfaId: string) => {
    setFormEdited(true);

    if (productDetails?.cfas && moqValue > 0) {
      setProductDetails({
        ...productDetails,
        cfas: productDetails?.cfas.map((item) => {
          if (item?.id === selectedCfaId)
            return { ...item, minOrderQty: moqValue };
          return item;
        }),
      });
    }
  };

  const onDeleteCfa = (id: string) => {
    setFormEdited(true);
    console.log(id);
    if (productDetails?.cfas) {
      setProductDetails({
        ...productDetails,
        cfas: [
          ...productDetails?.cfas?.filter((cfa) => {
            return cfa?.id !== id;
          }),
        ],
      });
    }
  };

  const onOpenCFADropdown = () => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: '',
    });
  };

  const renderSelectedCfas = () => {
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
          gap: 10,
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
                  alignItems: 'center',
                }}
              >
                <TextField
                  label="MOQ"
                  id="outlined-size-small"
                  defaultValue="Small"
                  size="small"
                  value={cfa?.minOrderQty || 0}
                  onChange={(e) => onUpdateMOQ(Number(e.target.value), cfa?.id)}
                  type="number"
                  sx={{ marginRight: 8, maxWidth: 120 }}
                />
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
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
      }}
    >
      {productDetails?.division?.value !== '' && (
        <Autocomplete
          disablePortal
          id={'cfa'}
          options={
            cfaSearchAPIResponse?.isFetching
              ? [{ label: '', value: '' }]
              : cfaSearchAPIResponse?.data?.cfas?.map((searchedCfa) => {
                  return {
                    label: searchedCfa?.supplierName,
                    value: searchedCfa?.id,
                  };
                }) || [{ label: '', value: '' }]
          }
          onOpen={() => onOpenCFADropdown()}
          style={{
            marginBottom: 5,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label={'Select CFA'}
              inputProps={{
                ...params.inputProps,
                style: { fontSize: 13 },
              }}
              InputLabelProps={{
                ...params.InputLabelProps,
                style: {
                  fontSize: 13,
                },
              }}
              InputProps={{
                ...params.InputProps,
                sx: { borderRadius: '10px' },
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
                <AvatarNameStatus
                  companyName={option?.label}
                  onClick={() => {}}
                  profilePic={''}
                  textOverflowLimit={40}
                  status={''}
                  isHyperLink={false}
                  textStyle={{
                    fontSize: 13,
                  }}
                />
                <div style={{ marginRight: 10 }}>
                  {productDetails?.cfas?.filter(
                    (selectedCfa) => selectedCfa?.id === option?.value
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
                      />
                      Added
                      <Icon
                        name="delete"
                        type="antdesign"
                        size={14}
                        style={{ marginHorizontal: 6 }}
                        color={colors.persianRed.color}
                        onPress={() => onDeleteCfa(option?.value)}
                      />
                    </span>
                  ) : (
                    <span
                      onClick={() => onSelectCfa(option?.value)}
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
          }}
        />
      )}
      {renderSelectedCfas()}
    </div>
  );
};
