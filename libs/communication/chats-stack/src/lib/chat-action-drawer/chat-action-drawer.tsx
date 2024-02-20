import React, { useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import { ChatActionType, ThemeContext, colors } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionProductCard } from './chat-action-product-card';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { InputAdornment, TextField } from '@mui/material';

type Screen = 'list' | 'review';

interface ActionDrawer {
  open: boolean;
  type: ChatActionType;
  subHeading: string | any;
}

interface ChatActionDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: any;
}

export const ChatActionDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [listOptions, setListOptions] = useState<any[]>([]);
  const [showFooter, setShowFooter] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [screen, setScreen] = useState<Screen>('list');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const goToReview = () => {
    setScreen('review');
  };

  const onCheckUnCheck = (item: any) => {
    console.log(item);
    if (selectedOptions?.find((i) => i?.id === item?.id)) {
      setSelectedOptions((prevState) => {
        return [...prevState?.filter((i) => i?.id !== item?.id)];
      });
    } else {
      const selectedProduct = listOptions?.filter((i) => i?.id === item?.id)[0];
      setSelectedOptions((prevState) => {
        return [...prevState, ...selectedProduct];
      });
    }
  };

  const renderFooter = () => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontSize: 14,
            ...theme.fontConfig.regular,
          }}
        >{`${selectedOptions?.length ?? 0} Selected`}</span>
        <button
          style={{
            padding: 10,
            paddingLeft: 18,
            paddingRight: 18,
            borderRadius: 24,
            border: 'none',
            backgroundColor: '#4481B4',
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
          }}
          onClick={goToReview}
        >
          {screen === 'list' ? (
            <>
              <span
                style={{
                  color: colors.white.color,
                  marginRight: 5,
                  ...theme.fontConfig.regular,
                }}
              >
                Review and Send
              </span>
              <COMMS_SVGS.RightArrow style={{ color: colors.white.color }} />
            </>
          ) : (
            <span
              style={{
                color: colors.white.color,
                marginRight: 5,
                ...theme.fontConfig.regular,
              }}
            >
              Send Prices
            </span>
          )}
        </button>
      </div>
    );
  };

  const onSearch = (searchKey: string) => {
    console.log('searchKey: ', searchKey);
    setSearchKey(searchKey);
  };

  const renderSectionOne = () => {
    if (screen === 'list') {
      return (
        <TextField
          id="chat-action-outlined-basic"
          label="Search"
          placeholder="Search SKU, Product Name"
          variant="outlined"
          onChange={(e) => onSearch(e?.target?.value)}
          style={{
            marginLeft: 20,
            marginRight: 20,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
            startAdornment: (
              <InputAdornment position="start">
                <COMMS_SVGS.Search />
              </InputAdornment>
            ),
          }}
        />
      );
    } else if (screen === 'review') {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginLeft: 20,
            marginRight: 20,
            cursor: 'pointer',
            ...theme.fontConfig.regular,
          }}
          onClick={() => setScreen('list')}
        >
          <COMMS_SVGS.RightArrow
            style={{ rotate: '180deg', marginRight: 10 }}
          />
          <span style={{ ...theme.fontConfig.semiBold, fontSize: 15 }}>
            Selected products
          </span>
        </div>
      );
    }
    return <></>;
  };

  const renderSectionTwo = () => {
    if (actionDrawer?.type === ChatActionType.SEND_PRICES) {
      if (screen === 'list') {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {listOptions?.length > 0 ? (
              listOptions?.map((item) => {
                const isSelected = selectedOptions?.find(
                  (i) => i?.id === item?.id
                );
                return (
                  <ChatActionProductCard
                    product={item}
                    isSelected={isSelected}
                    onCheckUnCheck={onCheckUnCheck}
                  />
                );
              })
            ) : (
              <span
                style={{
                  ...theme.fontConfig.regular,
                }}
              >
                No products to list
              </span>
            )}
          </div>
        );
      } else {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {selectedOptions?.map((item) => {
              return (
                <ChatActionProductCard
                  product={item}
                  isEdit={true}
                  onCheckUnCheck={onCheckUnCheck}
                />
              );
            })}
          </div>
        );
      }
    }
    return <></>;
  };

  useEffect(() => {
    if (actionDrawer?.open) {
      if (actionDrawer?.type === ChatActionType.SEND_PRICES) {
        productsListAPI({
          workspaceId: workspaceId,
          params: undefined,
          body: {
            searchKey: searchKey,
          },
        });
      }
    }
  }, [actionDrawer?.open, searchKey]);

  useEffect(() => {
    if (productsListAPIResponse?.isSuccess && productsListAPIResponse?.data) {
      setListOptions(productsListAPIResponse?.data?.products);
    }
  }, [productsListAPIResponse]);

  useEffect(() => {
    if (selectedOptions?.length > 0) {
      setShowFooter(true);
    } else {
      setShowFooter(false);
    }
  }, [selectedOptions]);

  return (
    <ChatDrawer
      isOpen={actionDrawer?.open}
      onCloseDrawer={() => {
        setSelectedOptions([]);
        onCloseDrawer();
      }}
      headingText={actionDrawer?.type}
      subHeadingText={actionDrawer?.subHeading}
      isLoading={productsListAPIResponse?.isLoading}
      renderSectionOne={renderSectionOne}
      renderSectionTwo={renderSectionTwo}
      showFooter={showFooter}
      footerCard={renderFooter}
    />
  );
};
