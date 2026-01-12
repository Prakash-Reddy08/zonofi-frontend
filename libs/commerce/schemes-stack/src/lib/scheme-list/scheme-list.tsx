import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import './scheme-list.scss';
import {
  AllInclusiveTable,
  KeyboardItemMetaData,
  scrollToItem,
  KeyboardAction,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import {
  ColumnConfig,
  ColumnKey,
  Scheme,
  SchemeTypes,
  useAppSelector,
  getSearchActive,
  useGetLoggedInUserType,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Image, Text, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { ProtectedTouchableOpacity } from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';
import { Hoverable } from 'react-native-web-hover';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import Icon from 'react-native-easy-icon';

interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  selectedRows: any[];
  setSortDirection: (value: string) => void;
  isFilterSelected: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate?: (id: number) => void;
  onClickEdit?: (id: number) => any;
  updateSchemeDetails: (
    shouldDelete: boolean,
    isActive: boolean,
    promotionCode: string
  ) => void;
}

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  onOpenDrawer,
  setSelectedIds,
  setSelectedId,
  selectedIds,
  setSelectedRows,
  handleNavigate,
  selectedRows,
  onClickEdit,
  updateSchemeDetails,
}) => {
  const { theme } = useContext(ThemeContext);
  const [keyboardItemMetaData, setKeyboardItemMetaData] =
    useState<KeyboardItemMetaData>({
      keyboardAction: KeyboardAction.null,
      keyboardCallback: () => {},
      keyboardActiveIndex: -1,
      itemIndex: -1,
    });
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const isSearchActive = useAppSelector(getSearchActive);
  const loggedInUserType = useGetLoggedInUserType();
  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);
  const [openPopupId, setOpenPopupId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      const isInsideDot = target.closest('.dots_icon');

      if (!isInsideDot && openPopupId === null) {
        setHoveredId(null);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [openPopupId]);

  const handleKeyDown = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardActiveIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardActiveIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: newCurrentIndex,
              keyboardAction: KeyboardAction.null,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardActiveIndex + 1,
          (schemes?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardActiveIndex: newCurrentIndex,
            keyboardAction: KeyboardAction.null,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Enter,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Delete,
          };
        });
      }
    }
  };

  useEffect(() => {
    if (!isSearchActive && loggedInUserType !== 'principal') {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [schemes, keyboardItemMetaData, isSearchActive]);

  const keyboardCallback = (keyCombination: string, itemIndex: number) => {
    if (keyCombination === 'escape' || keyCombination === 'delete') {
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardAction: KeyboardAction.null,
        };
      });
    }
    scrollToItem(
      containerRef,
      listItemRefs,
      keyboardItemMetaData.keyboardActiveIndex
    );
  };

  useEffect(() => {
    setKeyboardItemMetaData((prevState) => {
      return {
        ...prevState,
        keyboardCallback: keyboardCallback,
        keyboardActiveIndex: 0,
      };
    });
  }, []);

  const getSvgComponent = (icon: string) => {
    return (
      <img
        alt={icon}
        src={icon}
        style={{
          marginLeft: '5px',
          alignSelf: 'center',
          width: 20,
          height: 20,
        }}
      />
    );
  };

  const getRowCellDataMap = (schemes: Scheme[]) => {
    const newSchemes = schemes?.filter((x) => x?.promotionType !== null);
    return newSchemes.map((item, index) => {
      const promotionType = item.promotionType;
      const isBuyXGetY =
        promotionType === SchemeTypes.BUYXGETY ||
        promotionType === 'buy_x_get_y';
      const isProductDiscount =
        promotionType === 'product_discount' ||
        promotionType === SchemeTypes.PRODUCTDISCOUNT;
      const startMoment = moment.utc(item?.startsAt);
      const endMoment = moment.utc(item?.endsAt);
      const isComingSoon = startMoment.isAfter(moment());
      const isExpired = endMoment.isBefore(moment());

      console.log(item?.enabled, item?.name, 'enabled Status');

      return {
        id: item?.id,
        schemeName: (
          <div
            className="scheme-list-name-container"
            onClick={() => onOpenDrawer(item?.id)}
          >
            <span className="scheme-list-name-container-title primary-font-regular">
              {item?.name || '-'}
            </span>
            <span className="scheme-list-name-container-code primary-font-regular">
              {item?.promotionCode}
            </span>
          </div>
        ),

        customerSchemeCode: {
          title: item?.promotionCode,
          image: (
            <ProtectedTouchableOpacity
              permissions={['order_write']}
              onPress={() => {
                if (item?.productInCart === 0) {
                  if (selectedIds?.includes(item?.id)) {
                    setSelectedIds(selectedIds.filter((x) => x !== item?.id));
                    setSelectedRows(selectedIds.filter((x) => x !== item?.id));
                  } else {
                    setSelectedIds([...selectedIds, item?.id]);
                    setSelectedRows([...selectedRows, item]);
                  }
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri:
                    item?.productInCart === 0
                      ? selectedIds?.includes(item?.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                      : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </ProtectedTouchableOpacity>
          ),

          navigate: () => {
            onOpenDrawer(Number(item?.id));
          },
        },
        status: getToolTipMap(item),
        // skuCode: isBuyXGetY ? item.skusX : isProductDiscount ? item.sku : '-',
        schemeTitle: (
          <ProductTitleWithImage
            product={item?.product}
            onClick={() => {}}
            customStyles={{ padding: '0px', marginBlock: '12px' }}
            schemeItem={item}
          />
        ),
        pts: item.pts ? getFormattedAmount(Number(item.pts) ?? 0) : '-',
        ptr: item.ptr ? getFormattedAmount(Number(item.ptr) ?? 0) : '-',
        minQty: item?.minimumQty,
        freeQty: isBuyXGetY ? item.qtyY : '-',
        discount: isBuyXGetY
          ? '-'
          : item.discountPercentage
            ? `${item.discountPercentage}%`
            : '-',
        addToCart: {
          keyboardItemMetaData: { ...keyboardItemMetaData, itemIndex: index },
          enabled:
            !moment(item.endsAt).isBefore(moment()) &&
            loggedInUserType === 'distributor',
          id: Number(
            JSON.parse(
              isBuyXGetY
                ? (item.variantIdsX ?? '[0]')
                : (item.productVariantIds ?? '[0]')
            )[0]
          ),
          baseUom: item.baseUom ? item.baseUom : '-',
          minOrderQty: isBuyXGetY
            ? Number(item.qtyXFrom)
            : (item.minimumQty ?? 1),
          maxOrderQty: isBuyXGetY
            ? Number(item.qtyXTo)
            : (item.maximumQty ?? 100),
          packSize: item?.packSize ?? '1',
        },
        action: (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Popup
              open={openPopupId === item.id}
              onOpen={() => setOpenPopupId(item.id)}
              onClose={() => {
                setOpenPopupId(null);
                setHoveredId(null);
              }}
              trigger={
                <span
                  className="dots_icon"
                  style={{
                    fontSize: 24,
                    fontWeight: 500,
                    cursor: 'pointer',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    borderRadius: '4px',
                    backgroundColor:
                      hoveredId === item.id || openPopupId === item.id
                        ? '#EBF6FD'
                        : 'transparent',
                  }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => {
                    if (openPopupId !== item.id) {
                      setHoveredId(null);
                    }
                  }}
                >
                  <img
                    src={
                      hoveredId === item.id || openPopupId === item.id
                        ? SHARED_SVGS.DotmenuActiveIcon
                        : SHARED_SVGS.DotmenuIcon
                    }
                  />
                </span>
              }
              position={['bottom right']}
              on={['click']}
              closeOnDocumentClick
              nested
            >
              <div
                style={{
                  boxShadow: '0px 4px 12px  rgba(0,0,0,0.3)',
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: '#C9CCD680',
                  borderRadius: 4,
                  paddingTop: 6,
                  paddingBottom: 6,
                  minWidth: 100,
                }}
              >
                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        {
                          backgroundColor: hovered ? '#EBF6FD' : 'white',
                          paddingLeft: 16,
                          paddingVertical: 10,
                          paddingRight: 16,
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        },
                      ]}
                      onPress={() => onClickEdit && onClickEdit(item?.id)}
                    >
                      <SHARED_SVGS.EditIconNew
                        color="black"
                        style={{
                          height: 20,
                          width: 20,
                        }}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            color: theme.text.primary,
                            ...theme.fontConfig.regular,
                            fontWeight: 400,
                          },
                        ]}
                        nativeID="generic-table-cell-text"
                      >
                        Edit
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
                {!isComingSoon && !isExpired && (
                  <Hoverable>
                    {({ hovered }) => (
                      <TouchableOpacity
                        style={[
                          {
                            backgroundColor: hovered
                              ? item?.enabled
                                ? '#FCEBE7'
                                : '#EBF6FD'
                              : 'white',
                            paddingLeft: 16,
                            paddingVertical: 10,
                            paddingRight: 16,
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                          },
                        ]}
                        onPress={() =>
                          onClickEdit &&
                          updateSchemeDetails(
                            false,
                            item?.enabled,
                            item?.promotionCode ?? ''
                          )
                        }
                      >
                        <img
                          src={
                            item?.enabled
                              ? SHARED_SVGS.ToggleOffDeActive
                              : SHARED_SVGS.ToggleOnActive
                          }
                          alt="toggle-icon"
                          style={{ width: 20, height: 20 }}
                        />
                        <Text
                          style={[
                            {
                              fontSize: 16,
                              color: item?.enabled ? '#DD360C' : '#414854',
                              ...theme.fontConfig.regular,
                              fontWeight: 400,
                            },
                          ]}
                          // nativeID="generic-table-cell-text"
                        >
                          {item?.enabled ? 'Deactivate' : 'Activate'}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </Hoverable>
                )}
                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        {
                          backgroundColor: hovered ? '#FCEBE7' : 'white',
                          paddingLeft: 16,
                          paddingVertical: 10,
                          paddingRight: 16,
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        },
                      ]}
                      onPress={() =>
                        onClickEdit &&
                        updateSchemeDetails(
                          true,
                          item?.enabled,
                          item?.promotionCode ?? ''
                        )
                      }
                    >
                      <img
                        width={20}
                        height={20}
                        alt="trash"
                        src={SHARED_SVGS.DeleteIconNew}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            color: '#DD360C',
                            ...theme.fontConfig.regular,
                            fontWeight: 400,
                          },
                        ]}
                        // nativeID="generic-table-cell-text"
                      >
                        Delete
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
              </div>
            </Popup>
          </div>
        ),
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === schemes?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = schemes
        ?.filter((x: any) => x?.productInCart === 0 && x?.id)
        ?.map((x: any) => x?.id);
      const tempRow = schemes?.filter(
        (x: any) => x?.productInCart === 0 && x?.id
      );
      if (selectedIds?.length !== 0) {
        setSelectedIds([]);
        setSelectedRows([]);
      } else {
        setSelectedIds(temp);
        setSelectedRows(tempRow);
      }
    },
  };

  // if (!isUserPermittedToCreateOrder) {
  //   const newColumnConfigKeyValue: ColumnConfig = {
  //     ...columnConfig.customerSchemeCode,
  //     isCheckboxField: false,
  //   };
  //   const columnKey: CustomerSchemesColumnKey = 'customerSchemeCode';
  //   columnConfig[columnKey] = newColumnConfigKeyValue;
  // }

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    onOpenDrawer,
    checkboxData
  );

  const tableParams = useMemo(() => {
    if (loggedInUserType === 'principal') {
      return {
        containerRef: null,
        currentActiveIndex: -1,
        listItemRefs: undefined,
      };
    }
    return {
      containerRef: containerRef,
      currentActiveIndex: keyboardItemMetaData.keyboardActiveIndex,
      listItemRefs: listItemRefs,
    };
  }, [containerRef, keyboardItemMetaData, listItemRefs, loggedInUserType]);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(schemes) ?? []}
      containerRef={tableParams.containerRef}
      currentActiveIndex={tableParams.currentActiveIndex}
      listItemRefs={tableParams.listItemRefs}
      wrapperClassName="fixActionColumn scheme-data-table"
    />
  );
};

export const getToolTipMap = (scheme: Scheme) => {
  const startMoment = moment.utc(scheme?.startsAt);
  const endMoment = moment.utc(scheme?.endsAt);
  const isComingSoon = startMoment.isAfter(moment());
  const isExpired = endMoment.isBefore(moment());

  const text = isComingSoon
    ? 'Coming Soon'
    : isExpired
      ? 'Expired'
      : scheme?.enabled
        ? 'Active'
        : 'Inactive';
  const color = isComingSoon
    ? '#262626'
    : isExpired || !scheme?.enabled
      ? '#631805'
      : '#135439';
  const image = isComingSoon
    ? SHARED_SVGS.ComingSoon
    : isExpired
      ? SHARED_SVGS.Expired
      : SHARED_SVGS.Active;
  const bgColor = isComingSoon
    ? '#c2dbff'
    : isExpired || !scheme?.enabled
      ? '#fcebe7'
      : '#ccefe0';
  const title = isComingSoon
    ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
    : isExpired
      ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
      : `${startMoment?.format('Do MMMM')} - ${endMoment?.format(
          'Do MMMM YYYY'
        )}`;
  const className = 'primary-font-regular statusTag';

  const styles = {
    padding: '4px 8px',
    fontSize: '12px',
    lineHeight: '16px',
    borderRadius: '4px',
    width: 'fit-content',
  };

  return {
    text,
    color,
    image,
    bgColor,
    title,
    className,
    styles,
  };
};

export default SchemesList;
