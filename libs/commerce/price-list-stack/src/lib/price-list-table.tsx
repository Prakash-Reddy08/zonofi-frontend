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
import { styled } from '@mui/system';
import { Tooltip, TooltipProps } from '@mui/material';
export interface PriceListStackProps {
  priceListApiCall: () => void;
  configName?: string;
  priceListData: Pricing[];
  columnConFig: Record<ColumnKey, ColumnConfig>;
}

export function PriceListTable(props: PriceListStackProps) {
  const navigate = useNavigate();
  const { columnConFig, priceListData, configName, priceListApiCall } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = useReactTableCell(columnConFig);
  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const [updatePriceListReq, updatePriceListRes] = useUpdatePriceListMutation();

  const editAction = (isActive:boolean,priceListId: string) => {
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
            <View>
              <Icon
                type={'feather'}
                name={'more-vertical'}
                color={colors.manatee.color}
                size={25}
              />
            </View>
          }
          on={['click']}
          position={['bottom right', 'top right']}
          closeOnDocumentClick
          arrowStyle={{ color: theme.tag }}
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
            <Hoverable>
              {({ hovered }) => (
                <TouchableOpacity
                  style={{
                    backgroundColor: hovered ? '#4481B41F' : 'white',
                    paddingLeft: 8,
                    paddingVertical: 6,
                    paddingRight: 22,
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}
                  onPress={() => {
                    updatePriceListReq({
                      sellerWorkspaceId: selectedPrincipal,
                      priceListId: priceListId,
                      isDeactivate: isActive ? true : false,
                    });
                    priceListApiCall();
                  }}
                >
                  <Icon
                    type={'font-awesome'}
                    name={'toggle-off'}
                    size={14}
                    color= {!isActive ? "#414854" :"#DD360C"}
                  />
                  <Text
                    style={[
                      {
                        fontSize: 14,
                        color: !isActive ? '#414854' : '#DD360C',
                        ...theme.fontConfig.regular,
                      },
                    ]}
                  >
                    { !isActive ? 'Activate' :'Deactivate'}
                  </Text>
                </TouchableOpacity>
              )}
            </Hoverable>
            <Hoverable>
              {({ hovered }) => (
                <TouchableOpacity
                  style={{
                    backgroundColor: hovered ? '#4481B41F' : 'white',
                    paddingLeft: 8,
                    paddingVertical: 6,
                    paddingRight: 22,
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 10,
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
                  <img alt="trash" src={SHARED_SVGS.TrashIcon} />
                  <Text
                    style={[
                      {
                        fontSize: 14,
                        color: `#DD360C`,
                        ...theme.fontConfig.regular,
                      },
                    ]}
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

  const getColor = (status: string) => {
    if (status === 'EXPIRED' || status === 'DEACTIVATE') {
      return {
        bgColor: '#C935321A',
        fontColor: '#C93532',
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

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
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
    const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
      <Tooltip {...props} classes={{ popper: className }} />
    ))(({ theme }) => ({
      [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: 'white',
        color: 'black',
        boxShadow: '0px 3px 12px #0000001F',
      },
    }));

    if (item.filterBy.length === 1) {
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
    if (item.filterBy.length > 1) {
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
            {item.filterBy[0]} +{item.filterBy.length - 1}{' '}
          </span>
        </LightTooltip>
      );
    }

    return '';
  };
  const getRowData = () => {
    return priceListData?.map((item) => {
      return {
        name: {
          title: item.name,
          isHyperLink: true,
          navigate: () =>
            navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
              state: {
                id: item.priceListId,
              },
            }),
        },
        filterby: getFilterBy(item),
        code: (
          <div
            onClick={() => {
              navigate(CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST, {
                state: {
                  id: item.priceListId,
                },
              });
            }}
          >
            <IconWithText
              title={item.code}
              iconProps={
                item.status !== 'Draft'
                  ? {
                      text:
                        item.criteria === configName
                          ? 'Applied'
                          : 'Not Apllied',
                      textColor:
                        item.criteria === configName ? '#249F6C' : '#8C5E00',
                      size: 14,
                      iconName:
                        item.criteria === configName
                          ? 'checkcircle'
                          : 'warning',
                      iconType: 'antdesign',
                      iconColor:
                        item.criteria === configName ? '#249F6C' : '#DA9100',
                    }
                  : {}
              }
            />
          </div>
        ),
        type: item.type,
        status: (
          <TexitWithBgColor
            text={item.status.toUpperCase()}
            bgColor={getColor(item.status.toLocaleUpperCase()).bgColor}
            fontColor={getColor(item.status.toLocaleUpperCase()).fontColor}
          />
        ),
        numProducts: item.noOfProducts,
        createdOn: moment(item.createdOn).format('DD/MM/YYYY').toString(),
        criteria: item.criteria,
        options: editAction(item.isActive,item.priceListId.toString()),
        cfa: `${item?.cfas[0]?.cfaName || '-'} ${
          item?.cfas?.length > 1 ? `+${item?.cfas?.length - 1}` : ''
        }`,
        customer: `${item?.customers[0]?.customerName || '-'} ${
          item?.customers?.length > 1 ? `+${item?.customers?.length - 1}` : ''
        } `,
      };
    });
  };

  return (
    <AllInclusiveTable
      headerPaddingLeft={32}
      rowPaddingLeft={32}
      columns={columns}
      data={getRowData() || []}
      wrapperClassName={'fixActionColumn'}
    />
  );
}

export default PriceListTable;
