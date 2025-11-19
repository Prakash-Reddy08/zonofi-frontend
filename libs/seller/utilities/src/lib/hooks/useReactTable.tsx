import React, { useContext, useState, useRef, useEffect } from 'react';
import Menu from '@mui/material/Menu';
import { MenuItem, IconButton } from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import {
  Tooltip,
  TexWithImage,
  ThemeContext,
  colors,
  AvatarNameStatus,
  CustomerListStatusTag,
  CustomerGroups,
  CustomerListActions,
  CfaCustomersListOptions,
  CheckboxNavigate,
  CustomPopUp,
  ProductDeletePopUp,
  SearchDropDown,
  TextInputComponent,
  AvatarName,
  CheckboxText,
  NavigateLink,
  Button,
  AddAction,
  TexWithTruncate,
  getConfigBasedHeaderText,
  AddToCart,
  AddToOrder,
  SHARED_SVGS,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Text, TouchableOpacity, View, Image } from 'react-native';
import _ from 'lodash';
import {
  getUserPermissions,
  useAppSelector,
  ColumnConfig,
  ColumnKey,
  checkBoxOptionsList,
} from '@zonofi/seller-rtk-store';
import './useReactTable.css';
import EStyleSheet from 'react-native-extended-stylesheet';

export const useReactTableCell = (
  columnConfig: Record<ColumnKey, ColumnConfig> | undefined,
  setSortBy?: (value: string) => void,
  sortDirection?: string,
  setSortDirection?: (value: string) => void,
  sortIcon?: any,
  handleNavigate?: any,
  checkboxData?: {
    checkboxIcon: string;
    handleCheckboxClick: () => void;
    checkboxWidth?: string;
    checkboxHeight?: string;
    options?: checkBoxOptionsList[];
  },
  headerIcon?: any,
  SVGS?: any,
  disableCheckbox?: boolean
) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const defaultColor = theme.text.primary;
  const linkColor = theme.table.underline;
  const [info, setInfo] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const menuRef = useRef<HTMLDivElement | null>(null);
  // const options: checkBoxOptionsList[] = [
  //   {
  //     onClick: () => {},
  //     text: 'Select this Page',
  //     size: 16,
  //   },
  //   {
  //     onClick: () => {},
  //     text: 'Select all customers',
  //     size: 16,
  //   },
  // ];

  const checkBoxHandleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;

      // if click is inside the menu, do nothing
      if (menuRef.current && target && menuRef.current.contains(target)) {
        return undefined;
      }

      // if click is inside the anchor button, do nothing (since button toggles)
      if (anchorEl && target && anchorEl.contains(target as Node)) {
        return undefined;
      }

      // otherwise close the menu
      setAnchorEl(null);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [open, anchorEl]);

  const checkBoxHandleClose = () => {
    setAnchorEl(null);
  };

  const headerExtras = (headerExtra: any) => {
    const type = headerExtra.type;
    const title = headerExtra.title;
    const details = headerExtra.details;

    switch (type) {
      case 'info':
        return (
          <CustomPopUp
            icon={
              // <Icon
              //   type={'material'}
              //   name={'info'}
              //   color={info ? colors.steelBlue.color : colors.manatee.color}
              //   style={{
              //     fontSize: 15,
              //     marginLeft: 2,
              //     marginRight: -5,
              //   }}
              // />
              <img
                src={info ? SHARED_SVGS.InfoIconBlue : SHARED_SVGS.InputInfo}
                alt="info icon"
                style={{
                  width: 20,
                  height: 20,
                  marginLeft: 2,
                  marginRight: -5,
                  marginTop: 3,
                  cursor: 'pointer',
                  filter: info ? 'none' : 'grayscale(0.6)',
                }}
              />
            }
            // iconStyles={{
            //   width: 100,
            // }}
            event="hover"
            arrow={true}
            color={theme.primary}
            onOpen={() => setInfo(true)}
            onClose={() => setInfo(false)}
            content={
              <span style={{ marginTop: '-3px' }}>
                {headerExtra?.iconTextArray ? (
                  <div className="info-text-container">
                    {headerExtra.iconTextArray.map((each) => (
                      <div className="info-text-container-each-item">
                        <img
                          src={each?.icon}
                          alt="eachImage"
                          className="info-text-container-each-item-img"
                        />
                        <span
                          style={{
                            color: each?.textColor,
                            ...theme.fontConfig.regular,
                          }}
                          className="info-text-container-each-item-text"
                        >
                          {each?.text}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      backgroundColor: theme.primary,
                      padding: 16,
                      width: 250,
                      boxShadow: `0px 4px 12px rgba(0, 0, 0, 0.08)`,
                    }}
                  >
                    <p
                      style={{
                        ...theme.fontConfig.bold,
                        color: theme.filter.text,
                        letterSpacing: 1,
                        fontSize: 12,
                      }}
                    >
                      {title}
                    </p>
                    <p
                      style={{
                        ...theme.fontConfig.regular,
                        color: theme.text.primary,
                        fontSize: 16,
                      }}
                    >
                      {details}
                    </p>
                  </div>
                )}
              </span>
            }
          />
        );
      case 'kababMenu':
        return (
          <ProductDeletePopUp
            handleClick={headerExtra.handleClick}
            SVGS={SVGS}
          />
        );
      case 'linkButton':
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Button
              variant={'plain'}
              text={headerExtra.title}
              onPress={() => {
                headerExtra.handleClick && headerExtra.handleClick();
              }}
              plainColor={colors.white.color}
              textStyle={{
                ...theme.fontConfig.regular,
                color: '#4481B4',
                fontSize: 16,
                textAlign: 'center',
                alignItems: 'center',
              }}
              style={{
                borderRadius: 6,
                paddingVertical: 4,
                paddingHorizontal: 4,
              }}
            />
          </div>
        );
      case 'checkbox':
        return (
          <div
            style={{
              marginLeft: 10,
            }}
          >
            <img
              src={headerIcon}
              onClick={headerExtra?.onClick}
              style={{
                cursor: 'pointer',
                opacity: headerExtra.disabled ? 0.5 : 1,
              }}
              alt=""
            />
          </div>
        );
      default:
        return null;
    }
  };

  const handleSort = (headerText: string) => {
    const sortKey = Object.entries(columnConfig || {}).find(
      ([k, column]) => column.name === headerText
    )?.[1]?.sortField;
    if (setSortBy) {
      console.log('ORDER DETAILS ----- SET SORT BY --- ', sortKey);
      setSortBy(sortKey || '');
    }
    if (setSortDirection) {
      console.log(
        'ORDER DETAILS ----- SET SORT DIR --- ',
        sortDirection === 'ASC' ? 'DESC' : 'ASC'
      );
      setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
    }
  };

  const tableHeader = (headerConfig: ColumnConfig) => {
    const { alignment } = headerConfig;

    const headerText = headerConfig.name;
    const isSortable = !!headerConfig.sortField;
    const isCheckboxField = headerConfig.isCheckboxField;
    const customIcon = headerConfig.icon;
    const handleCheckboxClick =
      checkboxData && checkboxData.handleCheckboxClick;
    const checkboxIcon = checkboxData && checkboxData.checkboxIcon;
    const extraElement = headerConfig.headerExtra;

    const headerStyles = EStyleSheet.create({
      standardHeaderStyle: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: alignment ? alignment : 'flex-start',
        alignItems: 'center',
      },
      standardHeaderTextStyle: {
        color: headerConfig.headerColor ?? colors.manatee.color,
        fontFamily: theme.fontConfig.semiBold.fontFamily,
        whiteSpace: 'nowrap',
        marginBlockStart: '1em',
        marginBlockEnd: '1em',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
      },
      sortIcon: {
        width: 10,
        height: 12,
        marginLeft: 10,
      },
      customIcon: {
        width: 20,
        height: 20,
        marginLeft: 4,
      },
    });

    return (
      <div
        style={{
          ...headerStyles['standardHeaderStyle'],
          ...(extraElement && extraElement.type === 'linkButton'
            ? { justifyContent: 'space-between' }
            : {}),
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
        }}
        className="react-table-container"
      >
        <div
          id="generic-table-header-text"
          style={{
            ...headerStyles['standardHeaderTextStyle'],
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          {/* ✅ Checkbox + Dropdown */}
          {isCheckboxField && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignContent: 'center',
                gap: '2px',
              }}
            >
              <button
                onClick={() => handleCheckboxClick?.()}
                disabled={disableCheckbox}
                style={{
                  background: 'none',
                  border: 'none',
                  paddingRight: 0,
                  paddingLeft: 5,
                  display: 'flex',
                  alignItems: 'center',
                  cursor: disableCheckbox ? 'not-allowed' : 'pointer',
                }}
              >
                <img
                  src={checkboxIcon}
                  style={{
                    height: checkboxData?.checkboxHeight || 16,
                    width: checkboxData?.checkboxWidth || 16,
                  }}
                  alt=""
                />
              </button>
              {(checkboxData?.options?.length ?? 0) > 0 && (
                <div style={{ position: 'relative' }}>
                  <IconButton
                    onClick={checkBoxHandleClick}
                    style={{ padding: '0px' }}
                  >
                    {open ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
                  </IconButton>

                  {open && (
                    <div
                      ref={menuRef}
                      style={{
                        position: 'absolute',
                        top: '100%', // directly below the icon
                        left: '84px',
                        transform: 'translateX(-50%)',
                        marginTop: 4,
                        backgroundColor: '#fff',
                        border: '1px solid #D9D9D9',
                        borderRadius: 6,
                        boxShadow: '0 0 12px 0 rgba(0, 0, 0, 0.15)',
                        zIndex: 1300,
                        minWidth: anchorEl ? anchorEl.offsetWidth : 120,
                        overflow: 'hidden',
                        padding: '8px 0px',
                      }}
                    >
                      {(checkboxData?.options ?? []).map((option) => (
                        <div
                          key={option.text}
                          onClick={() => {
                            if (!option.disabled && option.onClick) {
                              option.onClick();
                            }
                            checkBoxHandleClose();
                          }}
                          style={{
                            padding: '8px 16px',
                            gap: '12px',
                            cursor: option.disabled ? 'not-allowed' : 'pointer',
                            color: option.fontColor || '#000',
                            fontSize: option.size || 16,
                            borderRadius: 0,
                            lineHeight: '20px',

                            backgroundColor: option.disabled
                              ? '#F5F5F5'
                              : 'transparent',
                          }}
                          onMouseEnter={(e) => {
                            if (!option.disabled)
                              e.currentTarget.style.backgroundColor = '#EBF6FD';
                          }}
                          onMouseLeave={(e) => {
                            if (!option.disabled)
                              e.currentTarget.style.backgroundColor =
                                'transparent';
                          }}
                        >
                          {option.text}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ✅ Header Text */}
          {getConfigBasedHeaderText(headerText)}

          {/* ✅ Extra Element (non-linkButton) */}
          {extraElement &&
            extraElement.type !== 'linkButton' &&
            headerExtras(extraElement)}

          {/* ✅ Sortable Column */}
          {isSortable && (
            <button
              onClick={() => handleSort(headerText)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                marginLeft: '4px',
              }}
            >
              <img
                style={headerStyles.sortIcon}
                src={sortIcon}
                alt="Sort Icon"
              />
            </button>
          )}

          {/* ✅ Custom Icon */}
          {customIcon && (
            <img
              style={headerStyles.customIcon}
              src={customIcon}
              alt="Custom Icon"
            />
          )}
        </div>

        {/* ✅ Extra Element (linkButton type) */}
        {extraElement &&
          extraElement.type === 'linkButton' &&
          headerExtras(extraElement)}
      </div>
    );
  };

  const renderCell = (
    data: { row: any },
    columnKey: ColumnKey,
    color: string,
    index?: number
  ) => {
    const original = data?.row.original;
    const { field, alignment, isHyperlink, flexDirection } =
      columnConfig?.[columnKey] || {};

    const value: any = original[columnKey];

    const cellStyles = EStyleSheet.create({
      standardCellStyle: {
        display: 'flex',
        flexDirection: flexDirection ? flexDirection : 'row',
        justifyContent: alignment ? alignment : 'flex-start',
        paddingLeft: index === 0 ? 10 : 0,
        alignItems: 'center',
        paddingRight: alignment === 'flex-end' ? 0 : 0, //added to offset render from divider line incase of actions
      },
      standardCellTextStyle: {
        color,
        ...theme.fontConfig.regular,
        cursor: isHyperlink ? 'pointer' : undefined,
        whiteSpace: 'nowrap',
        marginBlockStart: '1em',
        marginBlockEnd: '1em',
      },
      multiLineCellStyle: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: alignment ? alignment : 'flex-start',
        paddingLeft: index === 0 ? 10 : 0,
        alignItems: 'center',
        paddingRight: alignment === 'flex-end' ? 0 : 0, //added to offset render from divider line incase of actions
        marginBlockStart: '0.5em',
        marginBlockEnd: '0.5em',
      },
      multiLineCellTextStyle: {
        color,
        ...theme.fontConfig.regular,
        cursor: isHyperlink ? 'pointer' : undefined,
        whiteSpace: 'nowrap',
      },
    });

    switch (field) {
      case 'checkboxNavigate':
        return (
          <CheckboxNavigate
            title={value?.title}
            image={value?.image}
            isHyperLink={value?.isHyperLink}
            navigate={value?.navigate}
            alignment={value?.alignment}
            textOverflowLimit={value?.textOverflowLimit}
            containerStyle={value?.containerStyle}
          />
        );
      case 'checkboxText':
        return (
          <CheckboxText
            title={value?.title}
            image={value?.image}
            isHyperLink={value?.isHyperLink}
            navigate={value?.navigate}
          />
        );
      case 'NavigateLink':
        return (
          <NavigateLink
            title={value?.title}
            isHyperLink={value?.isHyperLink}
            navigate={value?.navigate}
          />
        );
      case 'cfaCustomersListOptions':
        return (
          <CfaCustomersListOptions
            options={value}
            alignment={alignment || 'flex-end'}
          />
        );
      case 'customerListActions':
        return (
          <CustomerListActions
            rowData={value.rowData}
            fetchCustomerStatus={value.fetchCustomerStatus}
            inviteViaEmail={value.inviteViaEmail}
            setEditGroupModal={value.setEditGroupModal}
            shareLinkHandler={value.shareLinkHandler}
            setData={value.setData}
            alignment={alignment || 'flex-end'}
            onClickEdit={value.onClickEdit}
          />
        );
      case 'customerGroups':
        return <CustomerGroups customerGroups={value} />;
      case 'customerListStatusTag':
        return <CustomerListStatusTag isActive={value.isActive} />;
      case 'avatarNameStatus':
        return (
          <AvatarNameStatus
            companyName={value.companyName}
            profilePic={value.profilePic}
            status={value.status}
            customStatus={value.customStatus}
            onClick={value.onClick}
            textStyle={value?.textStyle}
            name={value?.name}
            textOverflowLimit={value?.textOverflowLimit}
            isHyperLink={value?.isHyperLink}
            swapIcon={value?.swapIcon}
            showCheckbox={value?.showCheckbox}
            checkbox={value?.checkbox}
          />
        );
      case 'avatarName':
        return (
          <AvatarName
            companyName={value.companyName}
            profilePic={value.profilePic}
            onClick={value.onClick}
            textStyle={value?.textStyle}
            textOverflowLimit={value?.textOverflowLimit}
          />
        );
      case 'toolTip':
        return (
          <Tooltip title={value.title} placement="bottom" arrow={true}>
            <div
              className={(value?.className && value?.className) || ''}
              style={{
                backgroundColor: value.bgColor,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: value.justifyContent ?? 'center',
                borderRadius: 4,
                paddingRight: 3,
                paddingLeft: 3,
                paddingTop: 2,
                paddingBottom: 2,
                width: value.width ?? '5vw',
                ...(value.styles || {}),
              }}
            >
              {value.showImage && (
                <View style={{ marginRight: 2 }}>
                  <Image
                    source={{ uri: value.image }}
                    style={{ height: 16, width: 16 }}
                  />
                </View>
              )}
              <p
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: value.textFontSize ?? 10,
                  color: value.color,
                  margin: 0,
                  padding: 0,
                }}
              >
                {value.text}
              </p>
            </div>
          </Tooltip>
        );
      case 'textWithImage':
        return (
          <TexWithImage
            title={value?.title}
            image={value?.image}
            isHyperLink={value?.isHyperLink}
            navigate={value?.navigate}
          />
        );
      case 'texWithTruncate':
        return (
          <TexWithTruncate
            title={value?.title}
            promotionId={value?.promotionId ?? 0}
          />
        );
      case 'component':
        return value;
      case 'addToCart':
        return value.enabled ? (
          <View style={{ alignItems: 'center' }}>
            <AddToCart
              selectedOrder={value}
              keyboardItemMetaData={value?.keyboardItemMetaData}
              defaultMOQ={value?.defaultMOQ}
              customerId={value?.customerId}
              onSuccessDeletedToCart={value?.onSuccessDeletedToCart}
              onSuccessAddedToCart={value?.onSuccessAddedToCart}
            />
          </View>
        ) : null;
      case 'multiLine':
        return (
          <View style={cellStyles.multiLineCellStyle}>
            <View>
              {value.map((line: any, index: number) => (
                <Text
                  style={cellStyles.multiLineCellTextStyle}
                  key={index}
                  nativeID="generic-table-cell-text"
                >
                  {line}
                </Text>
              ))}
            </View>
          </View>
        );
      case 'multiLine2':
        return (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={theme.fontConfig.regular} id="generic-table-cell-text">
              {value[0]}
            </span>
            <span
              style={{
                color: '#8590A2',
                fontSize: 13,
                ...theme.fontConfig.italic,
              }}
              id="generic-table-cell-text"
            >
              {value[1]}
            </span>
          </div>
        );
      case 'dropdown':
        return value.list && !value.hide ? (
          <SearchDropDown
            optionList={value.list}
            borderless={value.borderless}
            initialValue={value.selectedValue || value.list[0]}
            disableSearch={value?.disable}
            disabled={value?.disabledClick}
            onSelect={(id) => value.onSelect(data?.row.original?.id, id)}
            error={value?.error}
            disableActiveOptionSetting={
              value?.disableActiveOptionSetting || false
            }
            typeColumnValue={original['type']}
          />
        ) : null;
      case 'textinput':
        return (
          <View
            style={{
              paddingVertical: 5,
              paddingHorizontal: 3,
              borderRadius: 4,
              borderColor: value?.disable
                ? 'transparent'
                : theme.dropDown.borderColor,
              borderWidth: 1,
            }}
          >
            <TextInputComponent
              disable={value?.disable}
              defaultValue={value?.default}
              placeholder={value?.placeHolder}
              placeholderTextColor={theme.input.placeHolder}
              handleChange={value?.handleChange}
              data={data}
              type={value?.type}
              alignment={alignment}
            />
          </View>
        );
      case 'dropdownOrInput':
        return _.isString(value) ? (
          value
        ) : value?.list ? (
          <SearchDropDown
            optionList={value.list}
            initialValue={value.selectedValue || value.list[0]}
            onSelect={(id) => value.onSelect(data?.row.original?.id, id)}
            disableSearch={value?.disable}
          />
        ) : (
          <View
            style={{
              paddingVertical: 5,
              paddingHorizontal: 3,
              borderRadius: 4,
              borderColor: theme.dropDown.borderColor,
              borderWidth: 1,
            }}
          >
            <TextInputComponent
              disable={value?.disable}
              defaultValue={value?.default}
              placeholder={value?.placeHolder}
              placeholderTextColor={theme.input.placeHolder}
              handleChange={value?.handleChange}
              data={data}
              type={value?.type}
              alignment={alignment}
            />
          </View>
        );
      case 'addToOrder':
        return (
          <AddToOrder
            product={value?.product}
            productInOrder={value?.productInOrder}
            setOrderData={value?.setOrderData}
            showDelete={value?.showDelete}
            editable={value?.editable}
            showInfo={value?.showInfo}
            fromPoDetails={value?.fromPoDetails}
            alignment={value?.alignment ?? alignment}
            fromAddProduct={value?.fromAddProduct}
            addingProductToOrder={value?.addingProductToOrder}
          />
        );
      case 'addAction':
        return (
          <AddAction
            text={value?.text}
            hide={value?.hide}
            value={value?.value}
            onPress={value.onPress}
            alignment={value?.alignment}
          />
        );

      default:
        return (
          <View style={cellStyles.standardCellStyle}>
            <Text
              onPress={
                isHyperlink
                  ? () => handleNavigate(data?.row.original?.id)
                  : undefined
              }
              style={cellStyles.standardCellTextStyle}
              nativeID="generic-table-cell-text"
            >
              {value}
            </Text>
          </View>
        );
    }
  };

  const userPermissions = useAppSelector(getUserPermissions);

  const columns = Object?.entries(columnConfig || {})
    ?.filter(([_k, column]) => {
      const permissions = column?.permissions || [];
      if (
        !permissions.some((item) => userPermissions.includes(item)) &&
        permissions.length !== 0
      ) {
        return false;
      }
      return column?.isVisible === undefined || column?.isVisible === true;
    })
    .map(([columnKey, column]) => {
      if (!column?.isActionable) {
        return {
          id: columnKey,
          header: () => tableHeader(column),
          cell: (data: { row: any }) => {
            try {
              return renderCell(
                data,
                columnKey as ColumnKey,
                column.color ?? (column.isHyperlink ? linkColor : defaultColor)
              );
            } catch (error) {
              console.error(error);
              return null;
            }
          },
        };
      } else {
        return {
          id: 'download',
          isActionable: true,
          header: () => tableHeader(column),
          cell: () => (
            <Text style={{ display: 'flex', justifyContent: 'center' }}>
              <Icon
                type={'antdesign'}
                name={'download'}
                color={'#4481B4'}
                size={16}
              />
            </Text>
          ),
        };
      }
    });

  return columns;
};
