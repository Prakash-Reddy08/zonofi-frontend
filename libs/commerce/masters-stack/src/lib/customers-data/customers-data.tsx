import React, { useContext, useState } from 'react';
import Popup from 'reactjs-popup';
import { TouchableOpacity, View, Text, Modal } from 'react-native';
import { GroupOperations } from '../GroupOperations';
import {
  ThemeContext,
  ReactTable,
  Avatar,
  titleTruncate,
  colors,
  AllInclusiveTable,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  CustomerData,
  CustomerGroups,
  useInviteViaEmailMutation,
  useInActiveCustomerMutation,
  getDivisionSortDirection,
  useAppSelector,
  setDivisionSortDirection,
  dispatch,
  ColumnKey,
  ColumnConfig,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';

interface SortBy {
  sortBy: string;
  sortDirection: string;
}

interface Row {
  original: CustomerData;
}

interface CustomerListProps {
  customersList?: CustomerData[];
  buildData: (data?: SortBy) => Promise<void>;
  pageNo: number;
  columns?: any;
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setColumnConfig: (key: ColumnKey, value: boolean) => void;
}

export const CustomersData: React.FC<CustomerListProps> = ({
  customersList,
  buildData,
  pageNo,
  columns,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  setColumnConfig,
  navigate,
}) => {
  const linkTo = useLinkTo();
  const [inviteViaEmail, inviteResponse] = useInviteViaEmailMutation();
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [data, setData] = useState<CustomerData>();
  const [editGroupModal, setEditGroupModal] = useState(false);
  const [fetchCustomerStatus, customerStatusRes] =
    useInActiveCustomerMutation();
  React.useEffect(() => {
    if (inviteResponse?.data?.success) {
      setInviteSuccessModal(true);
      setTimeout(() => {
        buildData();
      }, 2500);
    }
  }, [inviteResponse?.data]);
  const currentTheme = useContext(ThemeContext);
  //@ts-ignore
  const { theme } = currentTheme;

  const showPopupUser = (item: CustomerData) => {
    const id = item?.id;
    const invitedUser = item?.id;
    if (!id || !invitedUser) {
      return null;
    }

    const profilePic = item.profilePic || '';
    const mobile = item.mobile
      ? `+91 ${item?.mobile?.slice(3)}`
      : `+91 ${item?.phone?.slice(3)}`;
    const name = `${item.companyName || ''}`;

    return (
      <View
        key={id}
        style={{
          marginTop: 10,
          marginLeft: '28%',
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View style={{ marginRight: 9 }}>
          <Avatar title={name} profileUrl={profilePic} cfa={true} size={32} />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginTop: 1,
            }}
          >
            <View
              style={{
                alignItems: 'flex-start',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={{
                    marginLeft: 2,
                    fontSize: 14,
                    color: theme.text.primary,
                  }}
                >
                  {name}
                </Text>
                {/* {!!userType && (
                  <Text style={styles.userType}> {userType} </Text>
                )} */}
              </View>
              <Text
                style={{
                  fontSize: 14,
                  marginTop: 1,
                  color: theme.text.primary,
                }}
              >
                {mobile}{' '}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  React.useEffect(() => {
    if (customerStatusRes?.data?.success) {
      buildData();
    }
  }, [customerStatusRes]);

  const renderAddTeamModal = () => {
    return (
      <Modal
        visible={editGroupModal}
        onDismiss={() => setEditGroupModal(false)}
        animationType="fade"
        transparent={true}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        />
        <View
          style={{
            width: 586,
            height: 669,
            margin: 'auto',
            borderRadius: 22,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: theme.enableEdit
              ? theme.drawer.background
              : theme.primary,
          }}
        >
          <TouchableOpacity
            onPress={() => setEditGroupModal(false)}
            style={{ alignSelf: 'flex-end', marginTop: 12, marginRight: 12 }}
          >
            <Icon
              type="antdesign"
              name="close"
              color={theme.text.primary}
              size={20}
            />
          </TouchableOpacity>

          <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
            <GroupOperations
              data={data}
              showPopupUser={showPopupUser}
              customerPage={true}
              setShowModal={setEditGroupModal}
              pageNo={pageNo}
              build={buildData}
            />
          </View>
        </View>
      </Modal>
    );
  };

  const getValue = (original: any, field: string) => {
    const nestedField = field?.split('.');
    if (nestedField?.length > 1) {
      return original[nestedField[0]]
        ? original[nestedField[0]][nestedField[1]]
        : null;
    }
    return original[field];
  };

  const renderCell = (
    data: { row: Row },
    columnKey: ColumnKey,
    color: string,
    onClick?: () => void
  ) => {
    const original = data?.row.original;
    const { field, isAdditional } = columnConfig[columnKey];
    const value = getValue(original, field);
    if (isAdditional) {
      return null;
    }

    const standardTextStyle = (color: string) => ({
      fontSize: 16,
      color,
      fontFamily: theme.fontConfig.regular.fontFamily,
      textDecoration: field === 'poNo' ? 'underline' : undefined,
    });

    const standardCellStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: (field === 'poNo' || true) ? 'flex-start' : 'center',
      paddingLeft: field === 'poNo' ? 10 : undefined,
      alignItems: 'center',
      marginLeft:
        field === 'invoiceQty' || field === 'invoiceAmt' ? 10 : undefined,
    };

    return (
      <div style={standardCellStyle} onClick={onClick}>
        <p style={standardTextStyle(color)}>
          {field === 'uploadedDate'
            ? moment(value).format('DD MMM, YYYY')
            : value}
        </p>
      </div>
    );
  };

  const sortByColumns = (headerText: string) => {
    const key = Object.keys(columnConfig).find(
      (k) => columnConfig[k as ColumnKey].name === headerText
    ) as ColumnKey;
    setSortBy(columnConfig[key]?.sortField || '');
  };

  const handleNavigate = (id: string) => {
    // navigate(
    //   `/admin/${checkRouteType(
    //     principalWorkspaceDetails?.type ?? ''
    //   )}/poOrderDetails?oid=${id}`
    // );
    // dispatch(updateHeaderVisible(false));
  };
  const standardHeaderStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
  };

  const standardHeaderTextStyle: React.CSSProperties = {
    fontSize: 14,
    color: colors.manatee.color,
    fontFamily: theme.fontConfig.bold.fontFamily,
    textAlign: 'left'
  };

  const tableHeader = (headerConfig: ColumnConfig) => {
    if (headerConfig.isAdditional) {
      return null;
    }

    const handleSort = () => {
      sortByColumns(headerText);
      setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
    };

    const headerText = headerConfig.name;
    const paddingLeft = headerText === 'PO Number' ? 10 : 0;
    const isSortable = !!headerConfig.sortField;

    return (
      <div style={{ ...standardHeaderStyle, paddingLeft }}>
        <p style={standardHeaderTextStyle}>
          {headerText}
          {isSortable && (
            <img
              alt=""
              src={SVGS.SortIcon}
              style={{ marginLeft: 10 }}
              onClick={handleSort}
            />
          )}
        </p>
      </div>
    );
  };

  const defaultColor = theme.text.primary;
  const columColors: Partial<Record<ColumnKey, string>> = {
    poNo: theme.table.underline,
  };
  console.log(columnConfig, 'column config test')

  const columns2 = Object.keys(columnConfig)?.map((id) => {
    const key = id as ColumnKey;
    if (!columnConfig[key].isActionable) {
      return {
        id,
        header: () => tableHeader(columnConfig[key]),
        cell: (data: { row: Row }) =>
          renderCell(
            data,
            key,
            columColors[key] || defaultColor,
            key === 'poNo'
              ? () => handleNavigate('')
              : undefined
          ),
      };
    } else {
      return {
        id: 'download',
        header: () => tableHeader(columnConfig[key]),
        cell: () => (
          <Icon
            type={'antdesign'}
            name={'download'}
            color={'#4481B4'}
            size={16}
          />
        ),
      };
    }
  });

  const renderModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={inviteSuccessModal}
        onRequestClose={() => {
          setInviteSuccessModal(false);
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        />
        <View
          style={{
            width: 586,
            height: 669,
            margin: 'auto',
            borderRadius: 22,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: theme.enableEdit
              ? theme.drawer.background
              : theme.primary,
          }}
        >
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '90px',
            }}
          >
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
                backgroundColor: '',
              }}
            >
              <Icon
                type="feather"
                name="check"
                size={80}
                style={{
                  color: theme.text.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </View>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                color: theme.text.primary,
                lineHeight: 30,
              }}
            >
              {'Invite sent successfully!'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setInviteSuccessModal(false);
            }}
          >
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              style={{
                width: 350,
                height: 56,
                borderRadius: 6,
                marginHorizontal: 15,
                marginVertical: 25,
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: '#fff',
                  textAlign: 'center',
                }}
              >
                Dismiss
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  };

  const onNavigationToGroup = (item: CustomerData) => {
    linkTo(
      `/admin/invites/selectionhiearachy?id=${item?.id}&senderWorkspaceId=${item.senderWorkspaceId}&clientWorkspaceId=${item?.senderUserId}&from=zonomoney`
    );
  };

 

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <div
        style={{
          backgroundColor: theme.graphs.header,
          paddingLeft: 15,
          paddingRight: 15,
          paddingBottom: 15,
          borderRadius: 4,
          width: 188,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'EMAIL',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
          }}
        >
          <Icon
            type="antdesign"
            name="mail"
            style={{ fontSize: 18, marginRight: 10 }}
            color={theme.text.primary}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
            }}
          >
            Invite with email
          </span>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'SMS',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
          }}
        >
          <Icon
            type="antdesign"
            name="message1"
            color={'#fff'}
            style={{ fontSize: 18, marginRight: 10 }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
            }}
          >
            Invite with SMS
          </span>
        </TouchableOpacity>
        {/* <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px, 0px',
          }}
        >
          <Icon
            type="entypo"
            name="link"
            color={theme.text.primary}
            style={{ fontSize: 18, marginRight: 10 }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
            }}
          >
            Share Link
          </span>
        </TouchableOpacity> */}
      </div>
    );
  };

  const renderReInviteOptions = (
    inviteId: string,
    senderWorkspaceId: string
  ) => {
    return (
      <Popup
        trigger={
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              cursor: 'pointer',
            }}
          >
            <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            />
            <span
              style={{
                fontSize: 14,
                fontFamily: 'Fira Sans',
                fontWeight: 'bolder',
                color: theme.text.primary,
              }}
            >
              Re-Invite
            </span>
          </div>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const renderInviteOptions = (inviteId: string, senderWorkspaceId: string) => {
    return (
      <Popup
        trigger={
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              cursor: 'pointer',
            }}
          >
            <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            />
            <span
              style={{
                fontSize: 14,
                fontFamily: 'Fira Sans',
                fontWeight: 'bolder',
                color: theme.text.primary,
              }}
            >
              Invite
            </span>
          </div>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const renderGroups = (customerGroups: CustomerGroups[]) => {
    if (customerGroups.length) {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '15px 10px',
            flexDirection: 'row',
            width: '100%',
            flex: 'wrap',
          }}
        >
          {customerGroups?.map((group: CustomerGroups, index: number) => {
            const colors = ['#6C46A8', '#86D1FA', '#64E6BA', '#FD6159'];
            return (
              <div
                key={index}
                style={{
                  height: 20,
                  borderRadius: 4,
                  border: `1px solid ${colors[index]}`,
                  padding: 4,
                  backgroundColor: theme.table.tag,
                  paddingTop: 4,
                  marginRight: 6,
                  marginTop: 4,
                }}
              >
                <span
                  style={{
                    color: theme.text.primary,
                    fontSize: 10,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    textAlign: 'center',
                  }}
                >
                  {group?.name}
                </span>
              </div>
            );
          })}
        </div>
      );
    } else {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '15px 10px',
            flexDirection: 'row',
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <span
            style={{
              color: theme.text.primary,
              fontSize: 10,
              textAlign: 'center',
            }}
          >
            -
          </span>
        </div>
      );
    }
  };

  const getStatusTag = (isActive: boolean) => {
    const color = isActive ? '#00C17F' : '#C93532';
    const iconName = isActive ? 'unlock' : 'lock';
    const text = isActive ? 'UNLOCKED' : 'LOCKED';
    return (
      <View
        style={{
          width: 75,
          height: 18,
          backgroundColor: isActive ? '#64E6BA1A' : '#E85B491A',
          borderRadius: 2,
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        <Icon type={'evilicon'} name={iconName} size={14} color={color} />
        <Text style={{ fontSize: 10, opacity: 10, color }}>{text}</Text>
      </View>
    );
  };

  const renderPopOver = (item: CustomerData) => {
    const { senderWorkspaceId } = item;
    const inviteId = item?.id;
    const isActive = item?.isActive === 1 ? true : false;
    return (
      <div>
        <Popup
          trigger={
            <span
              style={{
                marginLeft: 'auto',
                color: '#9295a5',
                fontSize: 24,
              }}
            >
              {' '}
              &#8942;{' '}
            </span>
          }
          position={['bottom right', 'bottom left', 'bottom center']}
          on={['hover', 'focus']}
          closeOnDocumentClick
          nested
        >
          <div
            style={{
              backgroundColor: theme.graphs.header,
              paddingLeft: 15,
              paddingRight: 15,
              paddingBottom: 15,
              paddingTop: 15,
              borderRadius: 4,
              width: 188,
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: '#9295a5',
                letterSpacing: 1,
              }}
            >
              MORE OPTIONS
            </p>
            {item.status === 'N' &&
              renderInviteOptions(inviteId, senderWorkspaceId)}
            {item.status === 'P' &&
              renderReInviteOptions(inviteId, senderWorkspaceId)}

            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: '32px',
              }}
              onPress={() =>
                fetchCustomerStatus({
                  workspaceId: item?.id,
                  isActive: !isActive,
                })
              }
            >
              <p
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: 'Fira Sans',
                  fontWeight: 'bolder',
                }}
              >
                {item?.isActive === 1 ? `De-active User` : `Active User`}
              </p>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: '32px',
              }}
              onPress={() => onNavigationToGroup(item)}
            >
              <p
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: 'Fira Sans',
                  fontWeight: 'bolder',
                }}
              >
                Assign to a Group
              </p>
            </TouchableOpacity>
            {item?.customerGroups && item?.customerGroups?.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  setEditGroupModal(true);
                  setData(item);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontSize: 14,
                    color: theme.text.primary,
                    fontFamily: 'Fira Sans',
                    fontWeight: 'bolder',
                  }}
                >
                  Edit Assigned Groups
                </p>
              </TouchableOpacity>
            )}
          </div>
        </Popup>
      </div>
    );
  };

  const getStatus = (status: string) => {
    switch (status) {
      case 'P':
        return 'Invited';
      case 'N':
        return 'Not Invited';
      case 'A':
        return 'Accepted';
      default:
        return '';
    }
  };
  const sortByDivision = () => {
    let sortBy = { sortBy: 'divisionCount', sortDirection: sortDirection };
    const value = sortDirection === 'DESC' ? 'ASC' : 'DESC';
    dispatch(setDivisionSortDirection(value));
    buildData(sortBy);
  };

  const renderContext = (color: string, status: string, icon: any[]) => (
    <div style={{ flexDirection: 'row', alignItems: 'center' }}>
      <span
        style={{
          fontSize: 12,
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: color,
          marginRight: 5,
        }}
      >
        {status}
      </span>
      {icon?.length > 0 && (
        <Icon type={icon[0]} name={icon[1]} size={10} color={color} />
      )}
    </div>
  );
  const renderStatus = (value: string) => {
    const status = getStatus(value);
    switch (value) {
      case 'P':
        return renderContext('#F39C26', status, ['entypo', 'back-in-time']);
      case 'N':
        return renderContext(theme.text.primary, status, []);
      case 'A':
        return renderContext('#4F9E52', status, ['antdesign', 'checkcircle']);
      default:
        return '';
    }
  };

  // const columns = [
  //   {
  //     id: 'customerName',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             height: 45,
  //             borderBottomWidth: 2,
  //             borderBottomColor: '#292933',
  //             minWidth: '12rem',
  //             display: 'flex',
  //             justifyContent: 'flex-start',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontWeight: 500,
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //               textAlign: 'left',
  //               marginLeft: '10px',
  //             }}
  //           >
  //             Customer Name
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: {
  //       profilePic: string;
  //       status: string;
  //       companyName: string;
  //       id: string;
  //       distributorCode: string;
  //       senderWorkspaceId: string;
  //     }) => {
  //       const profilePic = data.profilePic ?? '';
  //       const companyName = data.companyName ?? 'Unknown';

  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             width: '12rem',
  //             alignItems: 'center',
  //             paddingBottom: 5,
  //             paddingTop: 5,
  //             marginLeft: '10px',
  //           }}
  //         >
  //           <span style={{ textDecoration: 'none', marginRight: 12 }}>
  //             <Avatar
  //               title={companyName}
  //               cfa={true}
  //               profileUrl={profilePic}
  //               size={32}
  //             />
  //           </span>
  //           <div
  //             style={{
  //               display: 'flex',
  //               flexDirection: 'column',
  //               width: '12rem',
  //               maxWidth: '85%',
  //             }}
  //           >
  //             <span
  //               style={{
  //                 fontFamily: theme.fontConfig.regular.fontFamily,
  //                 fontSize: 16,
  //                 color: theme.text.primary,
  //                 width: '12rem',
  //                 overflow: 'hidden',
  //                 whiteSpace: 'nowrap',
  //                 textOverflow: 'ellipsis',
  //               }}
  //             >
  //               {titleTruncate(companyName ?? '-', 12)}
  //             </span>
  //             {['P', 'N', 'A'].includes(data?.status) && (
  //               <div
  //                 style={{
  //                   display: 'flex',
  //                   flexDirection: 'row',
  //                   alignItems: 'center',
  //                   marginTop: 4,
  //                 }}
  //               >
  //                 {renderStatus(data.status)}
  //               </div>
  //             )}
  //           </div>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'status',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             height: 45,
  //             borderBottomWidth: 2,
  //             borderBottomColor: '#292933',
  //             width: '6rem',
  //             alignItems: 'center',
  //             display: 'flex',
  //             marginLeft: 20,
  //             justifyContent: 'center',
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //               fontWeight: 500,
  //             }}
  //           >
  //             Status
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: CustomerData) => {
  //       const isActive = data?.isActive === 1 ? true : false;
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             minWidth: 100,
  //             justifyContent: 'center',
  //             marginLeft: 30,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 14,
  //               fontWeight: 500,
  //               color: theme.text.primary,
  //               textAlign: 'center',
  //             }}
  //           >
  //             {getStatusTag(isActive)}
  //           </span>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'customerCode',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             height: 45,
  //             borderBottomWidth: 2,
  //             borderBottomColor: '#292933',
  //             width: '8rem',
  //             marginLeft: 13,
  //             alignItems: 'center',
  //             display: 'flex',
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontWeight: 500,
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //             }}
  //           >
  //             Customer Code
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: { distributorCode: string }) => {
  //       const customerCode = data.distributorCode ?? '-';
  //       return (
  //         <div
  //           style={{
  //             width: '8rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             marginLeft: 16,
  //           }}
  //         >
  //           {customerCode.length < 13 ? (
  //             <span
  //               style={{
  //                 fontFamily: theme.fontConfig.regular.fontFamily,
  //                 fontSize: 14,
  //                 fontWeight: 500,
  //                 color: theme.text.primary,
  //               }}
  //             >
  //               {customerCode && customerCode.length > 0 ? customerCode : '-'}
  //             </span>
  //           ) : (
  //             <Popup
  //               trigger={
  //                 <span
  //                   style={{
  //                     fontFamily: theme.fontConfig.regular.fontFamily,
  //                     fontSize: 14,
  //                     fontWeight: 500,
  //                     color: theme.text.primary,
  //                     textAlign: 'center',
  //                     width: '10rem',
  //                     flexWrap: 'wrap',
  //                     maxWidth: '70%',
  //                     overflow: 'hidden',
  //                     whiteSpace: 'nowrap',
  //                     textOverflow: 'ellipsis',
  //                   }}
  //                 >
  //                   {customerCode}
  //                 </span>
  //               }
  //               on={'hover'}
  //               closeOnDocumentClick
  //             >
  //               <div
  //                 style={{
  //                   backgroundColor: '#21222b',
  //                   borderRadius: 5,
  //                   alignItems: 'center',
  //                   justifyContent: 'center',
  //                   width: '100%',
  //                   padding: 5,
  //                 }}
  //               >
  //                 <span
  //                   style={{
  //                     fontSize: 12,
  //                     fontFamily: theme.fontConfig.regular.fontFamily,
  //                     color: theme.text.primary,
  //                   }}
  //                 >
  //                   {customerCode}
  //                 </span>
  //               </div>
  //             </Popup>
  //           )}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'mobile',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             height: 45,
  //             borderBottomWidth: 2,
  //             borderBottomColor: '#292933',
  //             width: '6rem',
  //             justifyContent: 'flex-start',
  //             alignItems: 'center',
  //             display: 'flex',
  //             minWidth: 105,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontWeight: 500,
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //             }}
  //           >
  //             Mobile Number
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: { phone: string }) => {
  //       const mobileNumber = data?.phone?.slice(1, 13) ?? '-';
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             marginLeft: 4,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 14,
  //               fontWeight: 500,
  //               color: theme.text.primary,
  //             }}
  //           >
  //             {mobileNumber}
  //           </span>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'noOfDivisions',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             flexDirection: 'row',
  //             alignItems: 'center',
  //             height: 45,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //               fontWeight: 500,
  //               minWidth: 108,
  //             }}
  //           >
  //             No. of Divisions
  //           </span>
  //           <TouchableOpacity>
  //             <img
  //               alt=""
  //               src={SVGS.SortIcon}
  //               style={{ marginLeft: 5 }}
  //               onClick={() => {
  //                 sortByDivision();
  //               }}
  //             />
  //           </TouchableOpacity>
  //         </div>
  //       );
  //     },
  //     accessor: (data: CustomerData) => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             flexDirection: 'row',
  //             alignItems: 'center',
  //             justifyContent: 'flex-end',
  //             marginLeft: 27,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 14,
  //               fontWeight: 500,
  //               color: theme.text.primary,
  //             }}
  //           >
  //             {data?.divisionCount ?? 0}
  //           </span>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'dlNumber',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //             height: 45,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontWeight: 500,
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //             }}
  //           >
  //             DL Number
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: CustomerData) => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             marginLeft: 12,
  //             display: 'flex',
  //             alignItems: 'center',
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 14,
  //               fontWeight: 500,
  //               color: theme.text.primary,
  //             }}
  //           >
  //             {data?.dlNumber ?? '-'}
  //           </span>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'gstNumber',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //             height: 45,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontWeight: 500,
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //             }}
  //           >
  //             GST Number
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: CustomerData) => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             marginLeft: 10,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 14,
  //               fontWeight: 500,
  //               color: theme.text.primary,
  //             }}
  //           >
  //             {data?.gstin ?? '-'}
  //           </span>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'groups',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             width: '8rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //             height: 45,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontWeight: 500,
  //               fontSize: 14,
  //               color: colors.manatee.color,
  //               fontFamily: theme.fontConfig.bold.fontFamily,
  //             }}
  //           >
  //             Groups
  //           </span>
  //         </div>
  //       );
  //     },
  //     accessor: (data: CustomerData) => {
  //       return (
  //         <div
  //           style={{
  //             width: '6rem',
  //             display: 'flex',
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //             marginLeft: 34,
  //           }}
  //         >
  //           <span
  //             style={{
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //               fontSize: 14,
  //               fontWeight: 500,
  //               color: theme.text.primary,
  //               textAlign: 'center',
  //             }}
  //           >
  //             {data?.customerGroups ? renderGroups(data?.customerGroups) : ''}
  //           </span>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'options',
  //     Header: () => {
  //       return (
  //         <div
  //           style={{
  //             height: 45,
  //             borderBottomWidth: 0.1,
  //             borderBottomColor: '#292933',
  //             justifyContent: 'center',
  //             width: '5rem',
  //           }}
  //         ></div>
  //       );
  //     },
  //     accessor: (data: CustomerData) => {
  //       return (
  //         <div
  //           style={{
  //             alignItems: 'center',
  //             padding: '5px 16px',
  //             textAlign: 'center',
  //             width: '100%',
  //             display: 'flex',
  //             flexDirection: 'row',
  //             marginLeft: 30,
  //           }}
  //         >
  //           {renderPopOver(data)}
  //         </div>
  //       );
  //     },
  //   },
  // ];

  return (
    <>
      <AllInclusiveTable columns={columns2} data={customersList ?? []} />
      {inviteSuccessModal && renderModal()}
      {editGroupModal && renderAddTeamModal()}
    </>
  );
};
