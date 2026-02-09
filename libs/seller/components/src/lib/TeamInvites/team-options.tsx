import { CustomPopUp, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export type RenderCustomPopupProps = {
  item: any;
  isCFA: boolean;

  /* popup + refs */
  optionsRef: any;
  openOptionsId: string;
  setOpenOptionsId: (id: string) => void;

  /* theme & styles */
  theme: any;
  styles: any;

  /* user / role */
  userType: string;
  UserType: any;

  /* state handlers */
  setSelectedMember: (item: any) => void;
  setSelectedTab: (tab: number) => void;
  setModal: (value: boolean) => void;

  /* lists */
  teamInvitesList: any[];

  /* actions */
  actionType: any;
  ActionType: any;
  setActionType: (type: any) => void;

  /* warning modal */
  setWarningMessage: (msg: string) => void;
  setOpenWarningModal: (value: boolean) => void;
};

export const RenderCustomPopup: React.FC<RenderCustomPopupProps> = ({
  item,
  isCFA,
  optionsRef,
  openOptionsId,
  setOpenOptionsId,
  theme,
  styles,
  userType,
  UserType,
  setSelectedMember,
  setSelectedTab,
  setModal,
  teamInvitesList,
  actionType,
  ActionType,
  setActionType,
  setWarningMessage,
  setOpenWarningModal,
}) => (
  <CustomPopUp
    popupRef={optionsRef}
    icon={
      <View
        style={[
          {
            marginRight: 4,
            borderRadius: 4,
            height: 32,
            width: 32,
            cursor: 'pointer',
          },
          openOptionsId === item?.id && {
            ...theme.filterButton.selected,
            // borderWidth: 1,
          },
        ]}
      >
        <View style={{ padding: 8 }}>
          {/* <Icon
            type="entypo"
            name="dots-three-vertical"
            size={16}
            color={
              openOptionsId === item?.id
                ? theme.filterButton.selected.borderColor
                : theme.filter.text
            }
          /> */}
          <img width={18} src={SHARED_SVGS.DotmenuIcon} />
        </View>
      </View>
    }
    event="click"
    open={openOptionsId === item?.id}
    onOpen={() => setOpenOptionsId(item?.id)}
    onClose={() => setOpenOptionsId('')}
    arrow={false}
    color={theme.primary}
    position={['bottom right']}
    content={
      <div
        className={`popup-container ${
          userType === 'distributor' || item?.userType === UserType.MEMBER
            ? 'popup-small'
            : 'popup-large'
        }`}
        style={{
          backgroundColor: theme?.menu?.background,
          borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {/* Assign CFA / Divisions */}
        {userType === 'distributor' ||
        item?.userType === UserType.MEMBER ? null : (
          <button
            className="popup-item"
            onClick={() => {
              setSelectedMember(
                teamInvitesList.find((x) => x?.id === item?.id)
              );
              setSelectedTab(1);
              setOpenOptionsId('');
              setModal(true);
            }}
          >
            {isCFA ? 'Assign CFA' : 'Assign Divisions'}
          </button>
        )}

        <div className="popup-divider" />

        {/* Suspend / Re-Activate */}
        <button
          className={`popup-item ${
            actionType === ActionType.SUSPEND_ACCESS ? 'active' : ''
          }`}
          onClick={() => {
            setSelectedMember(item);
            setActionType(ActionType.SUSPEND_ACCESS);
            setWarningMessage(
              item?.isActive
                ? `Are you sure, you want to suspend ${item?.name}`
                : `Are you sure, you want to Re-Active ${item?.name}`
            );
            setOpenOptionsId('');
            setOpenWarningModal(true);
          }}
        >
          {item?.isActive === false ? 'Re-Active' : 'Suspend Access'}
        </button>

        {/* Edit */}
        <button
          className={`popup-item ${
            actionType === ActionType.EDIT_DETAILS ? 'active' : ''
          }`}
          onClick={() => {
            setActionType(ActionType.EDIT_DETAILS);
            setSelectedMember(item);
            setOpenOptionsId('');
            setModal(true);
          }}
        >
          Edit Details
        </button>

        {/* Delete */}
        <button
          className={`popup-item ${
            actionType === ActionType.DELETE_USER ? 'active danger' : ''
          }`}
          onClick={() => {
            setSelectedMember(item);
            setActionType(ActionType.DELETE_USER);
            setWarningMessage(`Are you sure, you want to delete ${item?.name}`);
            setOpenOptionsId('');
            setOpenWarningModal(true);
          }}
        >
          Delete User
        </button>
      </div>
    }
    // content={
    //   <View
    //     style={[
    //       styles.modalContainer,
    //       {
    //         backgroundColor: theme?.menu?.background,
    //         borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
    //         height:
    //           userType === 'distributor' || item?.userType === UserType.MEMBER
    //             ? 114
    //             : 144,
    //       },
    //     ]}
    //   >
    //     {userType === 'distributor' ||
    //     item?.userType === UserType.MEMBER ? null : (
    //       <TouchableOpacity
    //         onPress={() => {
    //           setSelectedMember(
    //             teamInvitesList.find((x) => x?.id === item?.id)
    //           );
    //           setSelectedTab(1);
    //           setOpenOptionsId('');
    //           setModal(true);
    //         }}
    //       >
    //         <View style={[styles.subContainer, { paddingVertical: 8 }]}>
    //           <Text
    //             style={{
    //               color: theme.enableEdit ? theme.input.label : '#1D1D22',
    //               fontFamily: theme.fontConfig.regular.fontFamily,
    //             }}
    //           >
    //             {isCFA ? 'Assign CFA' : 'Assign Divisions'}
    //           </Text>
    //         </View>
    //       </TouchableOpacity>
    //     )}

    //     <View
    //       style={{
    //         width: '100%',
    //         height: 1,
    //         backgroundColor: theme.filter.divider,
    //       }}
    //     />

    //     {/* Suspend / Re-Activate */}
    //     <TouchableOpacity
    //       style={[
    //         styles.subContainer,
    //         {
    //           backgroundColor:
    //             actionType === ActionType.SUSPEND_ACCESS
    //               ? theme.enableEdit
    //                 ? theme.input.label
    //                 : '#4481B41A'
    //               : 'transparent',
    //         },
    //       ]}
    //       onPress={() => {
    //         setSelectedMember(item);
    //         setActionType(ActionType.SUSPEND_ACCESS);
    //         setWarningMessage(
    //           item?.isActive
    //             ? `Are you sure, you want to suspend ${item?.name}`
    //             : `Are you sure, you want to Re-Active ${item?.name}`
    //         );
    //         setOpenOptionsId('');
    //         setOpenWarningModal(true);
    //       }}
    //     >
    //       <Text
    //         style={{
    //           color:
    //             actionType === ActionType.SUSPEND_ACCESS
    //               ? theme.enableEdit
    //                 ? '#fff'
    //                 : '#4481B4'
    //               : theme.enableEdit
    //                 ? theme.input.label
    //                 : '#1D1D22',
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //         }}
    //       >
    //         {item?.isActive === false ? 'Re-Active' : 'Suspend Access'}
    //       </Text>
    //     </TouchableOpacity>

    //     {/* Edit */}
    //     <TouchableOpacity
    //       style={[
    //         styles.subContainer,
    //         {
    //           backgroundColor:
    //             actionType === ActionType.EDIT_DETAILS
    //               ? theme.enableEdit
    //                 ? theme.input.label
    //                 : '#4481B41A'
    //               : 'transparent',
    //         },
    //       ]}
    //       onPress={() => {
    //         setActionType(ActionType.EDIT_DETAILS);
    //         setSelectedMember(item);
    //         setOpenOptionsId('');
    //         setModal(true);
    //       }}
    //     >
    //       <Text
    //         style={{
    //           color:
    //             actionType === ActionType.EDIT_DETAILS
    //               ? theme.enableEdit
    //                 ? '#fff'
    //                 : '#4481B4'
    //               : theme.enableEdit
    //                 ? theme.input.label
    //                 : '#1D1D22',
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //         }}
    //       >
    //         Edit Details
    //       </Text>
    //     </TouchableOpacity>

    //     {/* Delete */}
    //     <TouchableOpacity
    //       style={[
    //         styles.subContainer,
    //         {
    //           backgroundColor:
    //             actionType === ActionType.DELETE_USER
    //               ? theme.enableEdit
    //                 ? theme.input.label
    //                 : '#4481B41A'
    //               : 'transparent',
    //         },
    //       ]}
    //       onPress={() => {
    //         setSelectedMember(item);
    //         setActionType(ActionType.DELETE_USER);
    //         setWarningMessage(`Are you sure, you want to delete ${item?.name}`);
    //         setOpenOptionsId('');
    //         setOpenWarningModal(true);
    //       }}
    //     >
    //       <Text
    //         style={{
    //           color:
    //             actionType === ActionType.DELETE_USER
    //               ? theme.enableEdit
    //                 ? '#fff'
    //                 : '#4481B4'
    //               : theme.enableEdit
    //                 ? theme.input.label
    //                 : '#1D1D22',
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //         }}
    //       >
    //         Delete User
    //       </Text>
    //     </TouchableOpacity>
    //   </View>
    // }
  />
);
