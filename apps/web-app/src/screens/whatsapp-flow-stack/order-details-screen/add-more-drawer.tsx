import { Button, SwipeableDrawer, Typography, styled } from '@mui/material';
import { grey } from '@mui/material/colors';
import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import React, { useContext, useState } from 'react';
import { ProductVariant } from '@zonofi/zono-money-store';
import { OrderData } from '@zonofi/zono-money-helpers';

interface ProductsList extends ProductVariant {
  updatingQty?: boolean;
}

type ProductsData = {
  searchKey: string;
  products: ProductsList[];
  setSearchKey: (val: string) => void;
};

interface AddMoreProductsDrawerProps {
  open: boolean;
  toggleDrawer: (val: boolean) => any;
  isSearchDrawer: boolean;
  productsData: ProductsData;
  orderData: OrderData;
  handleAddProductFromSearch: (id: any, moq: any) => any;
  handleReplaceProductFromSearch: (id: any) => any;
  onIncrement: (id: any) => void;
  onDecrement: (id: any) => void;
  isEditing: boolean;
}

export const AddMoreProductsDrawer: React.FC<AddMoreProductsDrawerProps> = ({
  open,
  toggleDrawer,
  isSearchDrawer,
  productsData,
  orderData,
  handleAddProductFromSearch,
  handleReplaceProductFromSearch,
  onDecrement,
  onIncrement,
  isEditing,
}) => {
  const { theme } = useContext(ThemeContext);

  const StyledBox = styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : grey[800],
  }));

  const Puller = styled('div')(({ theme }) => ({
    width: 30,
    height: 6,
    backgroundColor: theme.palette.mode === 'light' ? grey[300] : grey[900],
    borderRadius: 3,
    position: 'absolute',
    top: 8,
    left: 'calc(50% - 15px)',
  }));

  console.log('orderData: ', orderData);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={toggleDrawer(false)}
      onOpen={toggleDrawer(true)}
      swipeAreaWidth={56}
      disableSwipeToOpen={true}
      ModalProps={{
        keepMounted: false,
      }}
    >
      <StyledBox
        sx={{
          position: 'absolute',
          top: '-100px',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          visibility: 'visible',
          right: 0,
          left: 0,
          ...theme.fontConfig.regular,
        }}
      >
        <Puller />
        <Typography
          component="div"
          sx={{
            padding: '20px 14px 10px',
            color: 'text.secondary',
            ...theme.fontConfig.regular,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <h3
              style={{
                fontSize: '18px',
                color: '#091E42',
                ...theme.fontConfig.condensedSemiBold,
                padding: 0,
                margin: 0,
              }}
            >
              {isSearchDrawer ? 'Find Product' : 'Replace Product'}
            </h3>
            <Button
              disableRipple
              disableFocusRipple
              disableElevation
              sx={{
                all: 'unset',
                cursor: 'pointer',
                textAlign: 'center',
                background: 'none',
                boxShadow: 'none',
                border: 0,
                padding: 0,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: `${theme.fontConfig.condensedSemiBold} !important`,
                fontSize: '16px',
                color: '#32A7E8',
                width: 'auto',
                minWidth: 'auto',
                textTransform: 'capitalize',
              }}
              onClick={toggleDrawer(false)}
            >
              Close
            </Button>
          </div>
          <div
            id="find_search_section"
            style={{
              background: '#fff',
              borderRadius: '8px',
              padding: 0,
              margin: '10px 0px 5px',
            }}
          >
            <div
              style={{
                height: '37px',
                display: 'flex',
                justifyContent: 'start',
                alignItems: 'center',
                gap: '5px',
                padding: '0 10px',
                border: '1px solid #DCDFE4',
                borderRadius: '8px',
              }}
            >
              <p
                style={{
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <img height={20} width={20} src={SVGS.SearchIconOrder} />
              </p>
              <input
                style={{
                  border: 0,
                  fontSize: '16px',
                  fontFamily: `${theme.fontConfig.regular} !important`,
                }}
                type="text"
                placeholder="Search product to add"
                value={productsData?.searchKey}
                onChange={(e) => productsData?.setSearchKey(e.target.value)}
              />
            </div>
          </div>
        </Typography>
      </StyledBox>
      <StyledBox
        sx={{
          px: '14px',
          pb: '20px',
          height: '100%',
          overflow: 'auto',
          ...theme.fontConfig.regular,
          background: '#F1F2F4',
          mt: '0px',
        }}
      >
        <div id="findproduct_itemlist" style={{ margin: '22px 0 0' }}>
          {productsData?.products?.map((product) => {
            const isProductAlreadyAdded = orderData?.lines?.find(
              (item) => item?.productVariantId === product?.productVariantId
            );
            let qty = 0;
            if (isProductAlreadyAdded) {
              qty = isProductAlreadyAdded?.quantity;
            }
            return (
              <div
                key={product?.name}
                style={{
                  background: '#fff',
                  borderRadius: '12px',
                  border: '1px solid #DCDFE4',
                  padding: '14px 16px',
                  margin: '0 0 8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div>
                  <h4
                    style={{
                      padding: '0 0 5px',
                      margin: 0,
                      fontSize: '14px',
                      lineHeight: '16px',
                      color: '#091E42',
                      ...theme.fontConfig.condensedSemiBold,
                    }}
                  >
                    {product?.name}
                  </h4>
                  <div
                    style={{
                      fontSize: '14px',
                      color: '#091E42',
                      display: 'flex',
                      justifyContent: 'start',
                      alignItems: 'center',
                      gap: 4,
                      ...theme.fontConfig.condensedSemiBold,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        color: '#8590a2',
                      }}
                    >
                      Pack Size
                    </span>
                    <span>{product?.packSize}</span>
                  </div>
                  {orderData?.showPrice && (
                    <div
                      className=""
                      style={theme.fontConfig.condensedSemiBold}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          color: '#8590a2',
                        }}
                      >
                        {`Price: `}
                      </span>
                      <span style={{ fontSize: 14, color: '#091E42' }}>
                        {getFormattedAmount(product?.price / 100)}
                      </span>
                    </div>
                  )}
                  {(product?.promotions?.length !== 0 ||
                    product?.collections?.length !== 0) && (
                    <div style={{ display: 'flex' }}>
                      <div
                        style={{
                          background: '#d3f7c7',
                          padding: '2px 6px',
                          margin: '0 0 2px',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: '5px',
                          borderRadius: '3px',
                        }}
                      >
                        {/* <img height={10} src={SVGS.DiscountIconFindProduct} /> */}
                        <span
                          style={{
                            fontSize: '10px',
                            color: '#6bbe4d',
                            textTransform: 'none',
                            ...theme.fontConfig.condensedSemiBold,
                          }}
                        >
                          Offer
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {isProductAlreadyAdded ? (
                  <div
                    className="order-add-more-qty-btn"
                    style={{
                      opacity: isEditing ? 0.5 : 1,
                    }}
                  >
                    <img
                      src={SVGS.MinusIconWhite}
                      onClick={() => {
                        onDecrement(product?.productVariantId);
                      }}
                    />
                    {product?.updatingQty ? (
                      <LoadingSpinner size={15} />
                    ) : (
                      <input
                        className="order-add-more-add-to-cart-input"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*[.,]?[0-9]+"
                        onKeyDown={(e) => {
                          // e.key === 'Enter' &&
                          //   onChangeQuantity(
                          //     item?.lineInOrder,
                          //     quantityMap[item?.productVariantId]
                          //   );
                        }}
                        onBlur={() => {
                          // onChangeQuantity(
                          //   item?.lineInOrder,
                          //   quantityMap[item?.productVariantId]
                          // );
                        }}
                        onChange={(e) => {
                          // if (!isNaN(Number(e.target.value))) {
                          //   let initialQuantiyMap = quantityMap;
                          //   if (item?.productVariantId) {
                          //     initialQuantiyMap[
                          //       item?.productVariantId
                          //     ] = Number(e.target.value);
                          //   }
                          //   setQuantityMap({
                          //     ...initialQuantiyMap,
                          //   });
                          // }
                        }}
                        value={qty}
                      />
                    )}
                    <img
                      src={SVGS.PlusIconWhite}
                      onClick={() => {
                        onIncrement(product?.productVariantId);
                      }}
                    />
                  </div>
                ) : isSearchDrawer ? (
                  <div
                    className="order-add-more-add-to-cart"
                    onClick={() => {
                      handleAddProductFromSearch(
                        product?.productVariantId,
                        product?.minOrderQty
                      );
                    }}
                    style={{
                      opacity: isEditing ? 0.5 : 1,
                    }}
                  >
                    Add
                  </div>
                ) : (
                  <div
                    className="order-add-more-add-to-cart"
                    onClick={() => {
                      handleReplaceProductFromSearch(product?.productVariantId);
                    }}
                  >
                    Replace
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </StyledBox>
    </SwipeableDrawer>
  );
};
