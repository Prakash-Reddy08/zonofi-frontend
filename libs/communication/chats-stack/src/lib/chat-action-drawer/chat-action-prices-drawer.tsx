import React, { useEffect, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import {
  ChatActionType,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  Product,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionProductCard } from './chat-action-product-card';
import { COMMS_SVGS } from '@zonofi/communication-components';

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

export const ChatActionPricesDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [listOptions, setListOptions] = useState<any[]>([]);
  const [showFooter, setShowFooter] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Product[]>([]);
  const [screen, setScreen] = useState<Screen>('list');
  const [addNoteToggle, setAddNoteToggle] = useState(false);
  const [noteOptions, setNoteOptions] = useState([
    {
      label: 'Order today to avail at this prices',
      selected: false,
    },
    {
      label: 'Order more quantity to avail offers',
      selected: false,
    },
    {
      label: 'Logistic charges will be applied',
      selected: false,
    },
    {
      label: 'Logistic and Labour charges will be applied',
      selected: false,
    },
  ]);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const goToReview = () => {
    setScreen('review');
  };

  const updatePrice = (productId: number, newPrice: string) => {
    setSelectedOptions(
      selectedOptions?.map((product) => {
        if (product?.id === productId) {
          return {
            ...product,
            productVariants: [
              {
                ...product?.productVariants?.[0],
                price: Number((Number(newPrice) * 100)?.toFixed(2)),
              },
            ],
          };
        } else {
          return product;
        }
      })
    );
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

  const onCheckUnCheckNote = (item: any) => {
    setNoteOptions(
      noteOptions?.map((i) => {
        return i?.label === item?.label
          ? {
              label: i?.label,
              selected: !i?.selected,
            }
          : i;
      })
    );
  };

  const renderFooter = () => {
    return (
      <div>
        {screen === 'review' ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginBottom: 10,
            }}
          >
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: colors.steelBlue.color,
                display: 'flex',
                alignItems: 'center',
                marginBottom: 8,
                cursor: 'pointer',
              }}
              onClick={() => setAddNoteToggle(!addNoteToggle)}
            >
              Add Note{' '}
              <COMMS_SVGS.RightArrow
                style={{
                  rotate: addNoteToggle ? '90deg' : '270deg',
                  color: colors.steelBlue.color,
                  marginLeft: 5,
                }}
                width={18}
              />
            </span>
            {addNoteToggle && (
              <div>
                {noteOptions?.map((note) => {
                  return (
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: 12,
                        cursor: 'pointer',
                        marginBottom: 3,
                        ...theme.fontConfig.regular,
                      }}
                      onClick={() => onCheckUnCheckNote(note)}
                    >
                      {note?.selected ? (
                        <COMMS_SVGS.CheckboxChecked
                          style={{ marginRight: 5 }}
                        />
                      ) : (
                        <COMMS_SVGS.CheckboxUnchecked
                          style={{ marginRight: 5 }}
                        />
                      )}

                      {note?.label}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}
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
                <COMMS_SVGS.RightArrow
                  style={{
                    color: colors.white.color,
                  }}
                />
              </>
            ) : (
              <span
                style={{
                  color: colors.white.color,
                  ...theme.fontConfig.regular,
                }}
              >
                Send Prices
              </span>
            )}
          </button>
        </div>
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
        <div
          style={{
            display: 'flex',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: colors.gray.opacity20,
            borderRadius: '10px',
            padding: 10,
            marginLeft: 20,
            marginRight: 20,
          }}
        >
          <COMMS_SVGS.Search
            style={{
              marginRight: 10,
            }}
          />
          <input
            onChange={(e) => onSearch(e?.target?.value)}
            placeholder="Search SKU, Product Name"
            style={{
              fontSize: 13,
              border: 'none',
              flex: 1,
              ...theme.fontConfig.regular,
            }}
          />
        </div>
      );
      // return (
      //   <TextField
      //     id="chat-action-outlined-basic"
      //     label="Search"
      //     placeholder="Search SKU, Product Name"
      //     variant="outlined"
      //     onChange={(e) => onSearch(e?.target?.value)}
      //     style={{
      //       marginLeft: 20,
      //       marginRight: 20,
      //       fontFamily: theme.fontConfig.regular.fontFamily,
      //     }}
      //     inputProps={{
      //       style: { fontSize: 13 },
      //     }}
      //     InputLabelProps={{ style: { fontSize: 13 } }}
      //     InputProps={{
      //       sx: { borderRadius: '10px' },
      //       startAdornment: (
      //         <InputAdornment position="start">
      //           <COMMS_SVGS.Search />
      //         </InputAdornment>
      //       ),
      //     }}
      //   />
      // );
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
        return productsListAPIResponse?.isLoading ? (
          <LoadingSpinner customStyle={{ flex: 1 }} size="large" />
        ) : listOptions?.length > 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {listOptions?.map((item) => {
              const isSelected = selectedOptions?.find(
                (i) => i?.id === item?.id
              )
                ? true
                : false;
              return (
                <ChatActionProductCard
                  product={item}
                  isSelected={isSelected}
                  onCheckUnCheck={onCheckUnCheck}
                />
              );
            })}
          </div>
        ) : (
          <span
            style={{
              flex: 1,
              ...theme.fontConfig.regular,
            }}
          >
            No products to list
          </span>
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
                  isReview={true}
                  onCheckUnCheck={onCheckUnCheck}
                  updatePrice={updatePrice}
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
        setScreen('list');
        onCloseDrawer();
      }}
      headingText={actionDrawer?.type}
      subHeadingText={actionDrawer?.subHeading}
      renderSectionOne={renderSectionOne}
      renderSectionTwo={renderSectionTwo}
      showFooter={showFooter}
      footerCard={renderFooter}
    />
  );
};
