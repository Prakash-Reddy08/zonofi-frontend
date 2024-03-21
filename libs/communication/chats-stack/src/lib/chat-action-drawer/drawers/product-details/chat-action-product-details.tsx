import { Drawer } from '@mui/material';
import {
  ProductVariants,
  dispatch,
  getChatActionDrawer,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, ThemeContext } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import './product-details.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import _ from 'lodash';
import { Details } from './details';
import { OtherInfo } from './other-info';

export const ChatActionProductDetails: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [product, setProduct] = useState<ProductVariants>();
  const [selectedTab, setSelectedTab] = useState('details');

  const { open, entityId, customerId } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.VIEW_ORDER,
        suggestions: [],
        entityId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  useEffect(() => {
    if (open) {
      fetchProducts({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        params: {
          pageNo: 1,
          pageSize: 1,
        },
        body: {
          customerId: customerId,
          productVariantId: Number(entityId),
        },
      });
    }
  }, [open, entityId]);

  useEffect(() => {
    if (
      productsResponse?.isSuccess &&
      productsResponse?.data &&
      productsResponse?.data?.products?.length !== 0
    ) {
      setProduct(productsResponse?.data?.products[0]?.productVariants?.[0]);
    }
  }, [productsResponse]);

  const tabs = {
    details: <Details product={product} />,
    otherInfo: <OtherInfo product={product} />,
  };

  return (
    <Drawer
      open={open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '30%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      id="chat-drawer-root"
    >
      <div className="product-details">
        <div className="header" style={theme.fontConfig.bold}>
          Product Details
          <COMMS_SVGS.CloseCross
            color="#808285"
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="tab-navigator">
          {Object.keys(tabs).map((tab, index) => (
            <span
              key={index}
              className={`tab ${selectedTab === tab ? 'selected' : ''}`}
              onClick={() => setSelectedTab(tab)}
              style={{
                ...theme.fontConfig.semiBold,
                ...(selectedTab === tab
                  ? { color: theme.secondary, borderColor: theme.secondary }
                  : { color: '#808285', borderColor: 'transparent' }),
              }}
            >
              {_.startCase(_.camelCase(tab))}
            </span>
          ))}
        </div>
        {tabs[selectedTab]}
      </div>
    </Drawer>
  );
};
