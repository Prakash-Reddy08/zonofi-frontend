import React, { useContext } from 'react';
import {
  ColumnKey,
  ColumnConfig,
  Pricing,
  useUpdatePriceListMutation,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
  colors,
  Tooltip,
  LightTooltip,
  globalStyles,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import { TouchableOpacity, View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import { TexitWithBgColor } from './text-with-bg-color';
import IconWithText from './icon-with-text';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { tooltipClasses } from '@mui/material/Tooltip';
import { styled } from '@mui/material/styles';
import { TooltipProps } from '@mui/material';
import { AvatarSizeVariants, GetString, ZoAvatar } from '@zonofi/zo-components';
import './list.scss';
export interface PriceListStackProps {
  priceListApiCall: () => void;
  priceListData: Pricing[];
  columnConFig: Record<ColumnKey, ColumnConfig>;
}

interface DotsMenuProps {
  isActive: boolean;
  priceListId: string;
  priceListApiCall: () => void;
  updatePriceListReq: (params: any) => void;
  selectedPrincipal: string;
  theme: any;
}

const DotsMenu: React.FC<DotsMenuProps> = ({
  isActive,
  priceListId,
  priceListApiCall,
  updatePriceListReq,
  selectedPrincipal,
  theme,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        cursor: 'pointer',
      }}
    >
      <Popup
        trigger={
          <span
            className="dots_icon"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: 4,
              backgroundColor:
                isHovered || isPopupOpen ? '#EBF6FD' : 'transparent',
              cursor: 'pointer',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <img
              src={
                isHovered || isPopupOpen
                  ? SHARED_SVGS.DotmenuActiveIcon
                  : SHARED_SVGS.DotmenuIcon
              }
              alt="menu"
            />
          </span>
        }
        open={isPopupOpen}
        onOpen={() => setIsPopupOpen(true)}
        onClose={() => {
          setIsPopupOpen(false);
          setIsHovered(false);
        }}
        on={['click']}
        position={['bottom right']}
        closeOnDocumentClick
        nested
      >
        <View
          style={{
            shadowColor: colors.black.color,
            shadowOpacity: 0.29,
            shadowRadius: 12,
            shadowOffset: { height: 4, width: 0 },
            backgroundColor: colors.white.color,
            borderWidth: 1,
            borderColor: '#C9CCD680',
            borderRadius: 4,
            paddingVertical: 6,
            minWidth: 100,
          }}
        >
          {/* Activate/Deactivate */}
          <Hoverable>
            {({ hovered }) => (
              <div
                onClick={() => {
                  updatePriceListReq({
                    sellerWorkspaceId: selectedPrincipal,
                    priceListId,
                    isDeactivate: isActive,
                  });
                  priceListApiCall();
                }}
                style={{
                  backgroundColor: hovered
                    ? isActive
                      ? '#FCEBE7'
                      : '#EBF6FD'
                    : 'transparent',
                  padding: '10px 16px',
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                  width: '100%',
                  boxSizing: 'border-box',
                  borderRadius: 4,
                }}
              >
                <img
                  src={
                    !isActive
                      ? SHARED_SVGS.ToggleOnActive
                      : SHARED_SVGS.ToggleOffDeActive
                  }
                  alt="toggle-icon"
                  width={20}
                  height={20}
                />
                <span
                  style={{
                    fontSize: 16,
                    color: !isActive ? '#414854' : '#DD360C',
                    ...theme.fontConfig.regular,
                  }}
                >
                  {!isActive ? 'Activate' : 'Deactivate'}
                </span>
              </div>
            )}
          </Hoverable>

          {/* Delete */}
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                style={{
                  backgroundColor: hovered ? '#FCEBE7' : 'transparent',
                  paddingVertical: 10,
                  paddingHorizontal: 16,
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 8,
                  alignItems: 'center',
                }}
                onPress={() => {
                  updatePriceListReq({
                    sellerWorkspaceId: selectedPrincipal,
                    priceListId: priceListId,
                    isDelete: true,
                  });
                  priceListApiCall();
                }}
              >
                <img
                  width={20}
                  height={20}
                  alt="trash"
                  src={SHARED_SVGS.DeleteIconNew}
                />
                <Text
                  style={{
                    fontSize: 16,
                    color: '#DD360C',
                    ...theme.fontConfig.regular,
                    fontWeight: 400,
                  }}
                  // nativeID="generic-table-cell-text"
                >
                  Delete
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        </View>
      </Popup>
    </div>
  );
};

export const PriceListTable = (props: PriceListStackProps) => {
  const navigate = useNavigate();
  const { columnConFig, priceListData, priceListApiCall } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = useReactTableCell(columnConFig);
  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const [updatePriceListReq, updatePriceListRes] = useUpdatePriceListMutation();

  // const editAction = (isActive: boolean, priceListId: string) => {
  //   const [isHovered, setIsHovered] = React.useState(false);
  //   const [isPopupOpen, setIsPopupOpen] = React.useState(false);

  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         flexDirection: 'row',
  //         justifyContent: 'flex-end',
  //         cursor: 'pointer',
  //       }}
  //     >
  //       <Popup
  //         trigger={
  //           <span
  //             className="dots_icon"
  //             style={{
  //               display: 'flex',
  //               alignItems: 'center',
  //               justifyContent: 'center',
  //               width: '36px',
  //               height: '36px',
  //               borderRadius: 4,
  //               color: isHovered || isPopupOpen ? '#32A7E8' : '#000',
  //               fontSize: 24,
  //               fontWeight: 500,
  //               backgroundColor:
  //                 isHovered || isPopupOpen ? '#EBF6FD' : 'transparent',
  //               cursor: 'pointer',
  //             }}
  //             onMouseEnter={() => setIsHovered(true)}
  //             onMouseLeave={() => setIsHovered(false)}
  //           >
  //             <img
  //               src={
  //                 isHovered || isPopupOpen
  //                   ? SHARED_SVGS.DotmenuActiveIcon
  //                   : SHARED_SVGS.DotmenuIcon
  //               }
  //               alt="menu"
  //             />
  //           </span>
  //         }
  //         open={isPopupOpen}
  //         position={['bottom right']}
  //         on={['click']}
  //         closeOnDocumentClick
  //         // arrow={false}
  //         nested
  //         onOpen={() => setIsPopupOpen(true)}
  //         onClose={() => setIsPopupOpen(false)}
  //       >
  //         <View
  //           style={{
  //             shadowColor: colors.black.color,
  //             shadowOpacity: 0.29,
  //             shadowRadius: 12,
  //             shadowOffset: { height: 4, width: 0 },
  //             backgroundColor: colors.white.color,
  //             borderWidth: 1,
  //             borderColor: '#C9CCD680',
  //             borderRadius: 4,
  //             paddingVertical: 6,
  //             minWidth: 100,
  //           }}
  //         >
  //           <Hoverable>
  //             {({ hovered }) => (
  //               <TouchableOpacity
  //                 style={{
  //                   backgroundColor: hovered ? '#4481B41F' : 'white',
  //                   paddingVertical: 10,
  //                   paddingHorizontal: 16,
  //                   display: 'flex',
  //                   flexDirection: 'row',
  //                   gap: 10,
  //                   alignItems: 'center',
  //                 }}
  //                 onPress={() => {
  //                   updatePriceListReq({
  //                     sellerWorkspaceId: selectedPrincipal,
  //                     priceListId: priceListId,
  //                     isDeactivate: isActive ? true : false,
  //                   });
  //                   priceListApiCall();
  //                 }}
  //               >
  //                 <Icon
  //                   type={'font-awesome'}
  //                   name={'toggle-off'}
  //                   size={14}
  //                   color={!isActive ? '#414854' : '#DD360C'}
  //                 />
  //                 <Text
  //                   style={[
  //                     {
  //                       fontSize: 14,
  //                       color: !isActive ? '#414854' : '#DD360C',
  //                       ...theme.fontConfig.regular,
  //                     },
  //                   ]}
  //                 >
  //                   {!isActive ? 'Activate' : 'Deactivate'}
  //                 </Text>
  //               </TouchableOpacity>
  //             )}
  //           </Hoverable>
  //           <Hoverable>
  //             {({ hovered }) => (
  //               <TouchableOpacity
  //                 style={{
  //                   backgroundColor: hovered ? '#4481B41F' : 'white',
  //                   paddingVertical: 10,
  //                   paddingHorizontal: 16,
  //                   display: 'flex',
  //                   flexDirection: 'row',
  //                   gap: 10,
  //                   alignItems: 'center',
  //                 }}
  //                 onPress={() => {
  //                   updatePriceListReq({
  //                     sellerWorkspaceId: selectedPrincipal,
  //                     priceListId: priceListId,
  //                     isDelete: true,
  //                   });
  //                   priceListApiCall();
  //                 }}
  //               >
  //                 <img alt="trash" src={SHARED_SVGS.TrashIcon} />
  //                 <Text
  //                   style={[
  //                     {
  //                       fontSize: 14,
  //                       color: `#DD360C`,
  //                       ...theme.fontConfig.regular,
  //                     },
  //                   ]}
  //                 >
  //                   Delete
  //                 </Text>
  //               </TouchableOpacity>
  //             )}
  //           </Hoverable>
  //         </View>
  //       </Popup>
  //     </div>
  //   );
  // };

  const getColor = (status: string) => {
    if (status === 'EXPIRED' || status === 'DEACTIVATE') {
      return {
        bgColor: '#fcebe7',
        fontColor: '#631805',
      };
    } else if (status === 'SCHEDULED') {
      return {
        bgColor: '#DBE9FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'DRAFT') {
      return {
        bgColor: '#F1F2F4',
        fontColor: '#626F86',
      };
    }

    return { bgColor: '#CCEFE0', fontColor: '#135439' };
  };

  const [open, setOpen] = React.useState(false);
  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };
  const anchorRef = React.useRef<HTMLButtonElement>(null);

  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }

    prevOpen.current = open;
  }, [open]);

  const getFilterBy = (item: Pricing) => {
    const LightTooltip = styled(Tooltip)<TooltipProps>(({ theme }) => ({
      [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: 'white',
        color: 'black',
        boxShadow: '0px 3px 12px rgba(0, 0, 0, 0.12)',
      },
    }));

    if (item.filterBy?.length === 1) {
      return (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: '#414854',
          }}
        >
          {item.filterBy[0]}
        </span>
      );
    }
    if (item.filterBy?.length > 1) {
      return (
        <LightTooltip
          title={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: 8,
              }}
            >
              {item.filterBy
                ?.filter((item, index) => index !== 0)
                ?.map((item) => (
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '14px',
                      color: '#414854',
                    }}
                    className="comms-font-size-regular"
                  >
                    {item}
                  </span>
                ))}
            </span>
          }
        >
          <span
            onClick={handleToggle}
            ref={anchorRef}
            style={{ textDecoration: 'underline', cursor: 'pointer' }}
          >
            {item.filterBy[0]} +{item.filterBy?.length - 1}{' '}
          </span>
        </LightTooltip>
      );
    }

    return '';
  };
  const getRowData = () => {
    const getListItems = (
      data: { title: string; subTitle: string }[],
      offset: number,
      count: number
    ) => {
      const items = data?.slice(offset, count);
      return data?.slice(offset, count)?.map((x, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div
            style={{
              gap: 8,
              ...globalStyles.displayFlex,
              ...globalStyles.alignItemsCenter,
              // borderBottom: '1px solid #F0F0F0',
              borderBottom: isLast ? 'none' : '1px solid #F0F0F0',
              padding: '10px 16px',
            }}
          >
            <ZoAvatar variant={AvatarSizeVariants.MEDIUM} title={x?.title} />
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <GetString text={x?.title} fontColor="#262626" />
              <GetString text={x?.subTitle} fontColor="#8C8C8C" />
            </div>
          </div>
        );
      });
    };

    return priceListData?.map((item) => {
      return {
        // name: {
        //   title: item.name,
        //   isHyperLink: true,
        //   navigate: () =>
        //     navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
        //       state: {
        //         id: item.priceListId,
        //         totalProducts: item.noOfProducts,
        //       },
        //     }),
        // },
        name: (
          <div
            id="generic-table-cell-text"
            className="price-list-name-container"
            onClick={() =>
              navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
                state: {
                  id: item.priceListId,
                  totalProducts: item.noOfProducts,
                },
              })
            }
          >
            {/* <ZoAvatar title={item.name} variant={AvatarSizeVariants.MEDIUM} /> */}

            <span
              className="price-list-name-text"
              style={{ ...theme.fontConfig.regular }}
            >
              {item.name}
            </span>
          </div>
        ),

        filterby: getFilterBy(item),
        // code: {
        //   title: item.code,
        //   isHyperLink: true,
        //   navigate: () =>
        //     navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
        //       state: {
        //         id: item.priceListId,
        //         totalProducts: item.noOfProducts,
        //       },
        //     }),
        // },
        code: (
          <div id="generic-table-cell-text">
            <span
              className="price-list-code-text"
              style={{ ...theme.fontConfig.regular }}
            >
              {item.code}
            </span>
          </div>
        ),
        type: item.type,
        status: (
          <TexitWithBgColor
            // text={item.status.toUpperCase()}
            text={item.status}
            bgColor={getColor(item.status.toLocaleUpperCase()).bgColor}
            fontColor={getColor(item.status.toLocaleUpperCase()).fontColor}
          />
        ),
        numProducts: item.noOfProducts,
        createdOn: moment(item.createdOn).format('DD/MM/YYYY').toString(),
        criteria: item.criteria,
        // options: editAction(item.isActive, item.priceListId.toString()),
        options: (
          <DotsMenu
            isActive={item.isActive}
            priceListId={item.priceListId}
            priceListApiCall={priceListApiCall}
            updatePriceListReq={updatePriceListReq}
            selectedPrincipal={selectedPrincipal}
            theme={theme}
          />
        ),

        cfa:
          item?.cfas?.length > 0 ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString text={item?.cfas?.[0]?.cfaName} fontColor="#595959" />
              <LightTooltip
                title={
                  <div className="price-list-criteria-hover-container">
                    <GetString
                      text={`${item?.cfas?.length} Cfa's`}
                      fontColor="#8C8C8C"
                      fontSize="12px"
                      style={{
                        padding: '10px 16px',
                        borderBottom: '1px solid  #F0F0F0',
                      }}
                    />
                    {getListItems(
                      item?.cfas?.map((x) => ({
                        title: x?.cfaName,
                        subTitle: '',
                      })) ?? [],
                      1,
                      item?.cfas?.length
                    )}
                  </div>
                }
                placement="bottom"
              >
                <GetString
                  text={` +${item?.cfas?.length - 1}`}
                  fontColor="#32A7E8"
                  style={{
                    ...globalStyles.mL8,
                    cursor: 'pointer',
                  }}
                />
              </LightTooltip>
            </div>
          ) : (
            '-'
          ),
        customer:
          item?.customers?.length > 0 ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text={item?.customers[0]?.customerName}
                fontColor="#595959"
              />
              {item?.customers?.length > 1 && (
                <LightTooltip
                  title={
                    <div className="price-list-criteria-hover-container">
                      <GetString
                        text={`${item?.customers?.length - 1} Customers`}
                        fontColor="#8C8C8C"
                        fontSize="12px"
                        style={{
                          padding: '10px 16px',
                          borderBottom: '1px solid  #F0F0F0',
                          width: '100%',
                        }}
                      />
                      {getListItems(
                        item?.customers?.map((x) => ({
                          title: x?.customerName,
                          subTitle: '',
                        })) ?? [],
                        1,
                        item?.customers?.length
                      )}
                    </div>
                  }
                  placement="bottom"
                >
                  <GetString
                    text={` +${item?.customers?.length - 1}`}
                    fontColor="#32A7E8"
                    style={{
                      ...globalStyles.mL8,
                      cursor: 'pointer',
                    }}
                  />
                </LightTooltip>
              )}
            </div>
          ) : (
            '-'
          ),
        segment:
          item?.segments?.length > 0 ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text={item?.segments[0]?.channelName}
                fontColor="#595959"
              />
              <LightTooltip
                title={
                  <div className="price-list-criteria-hover-container">
                    <GetString
                      text={`${item?.segments?.length - 1} segments`}
                      fontColor="#8C8C8C"
                      fontSize="12px"
                      style={{
                        padding: '10px 16px',
                        borderBottom: '1px solid #F0F0F0',
                      }}
                    />
                    {getListItems(
                      item?.segments?.map((x) => ({
                        title: x?.channelName,
                        subTitle: '',
                      })) ?? [],
                      1,
                      item?.segments?.length
                    )}
                  </div>
                }
                placement="bottom"
              >
                <GetString
                  text={` +${item?.segments?.length - 1}`}
                  fontColor="#32A7E8"
                  style={{
                    ...globalStyles.mL8,
                    cursor: 'pointer',
                  }}
                />
              </LightTooltip>
            </div>
          ) : (
            ''
          ),
      };
    });
  };

  return (
    <AllInclusiveTable
      headerPaddingLeft={32}
      rowPaddingLeft={32}
      columns={columns}
      data={getRowData() || []}
      wrapperClassName={'fixActionColumn priceList-data-table'}
    />
  );
};

export default PriceListTable;
