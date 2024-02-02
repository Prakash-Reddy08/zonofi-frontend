import { CustomAvatar } from '@zonofi/seller-components';
import {
  clearAllChannelData,
  clearAllThreadsData,
  clearUnreadData,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  Environment,
  getConfigValue,
  imageTitle,
  ThemeContext,
} from '@zonofi/shared';
import React, { MutableRefObject, useContext, useState } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import './styles.css';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';

interface PrincipalSelectionDropDownButtonProps {
  dt_tour_ref: MutableRefObject<any>;
}

function toTitleCase(str) {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

const PrincipalSelectionDropDownButton = ({
  dt_tour_ref,
}: PrincipalSelectionDropDownButtonProps) => {
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const navigate = useNavigate();
  const location = useLocation();

  const [popupOpen, setpopupOpen] = useState(false);

  const { theme } = useContext(ThemeContext);

  const popupContent = (
    <ScrollView
      style={{
        maxHeight: 300,
        width: 202,
        shadowColor: '#000000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { height: 5, width: 5 },
        // position: 'absolute',
        backgroundColor: theme.header.primary,
        borderColor: '#C9CCD680',
        borderWidth: 1,
        borderRadius: 4,
        paddingTop: 6,
      }}
    >
      {linkedWorkspaces?.map((el) => {
        return (
          <TouchableOpacity
            key={el?.id}
            style={[
              styles.dropDownListStyle,
              {
                backgroundColor:
                  selectedLinkedWorkSpace?.id === el.id && '#4481B41F',
              },
            ]}
            onPress={() => {
              // setShow(!show);
              // // app navigator component is handling principal updation based on url

              dispatch(
                updateSelectedPrincipal({
                  customerName: el.spaceName,
                  id: el.id,
                  inviteId: el.inviteId,
                  principalWorkspaceId: el.principalWorkspaceId,
                  spaceName: el.spaceName,
                  workspaceId: el.clientWorkspaceId,
                })
              );
              console.log('im updating 3');

              dispatch(
                updatePrincipalWorkspaceDetails({
                  sellerId: el.principalWorkspaceId,
                  customerId: el.clientWorkspaceId,
                  type: '',
                  inviteId: el.inviteId,
                  id: el.id,
                  isCfa: false,
                  spaceName: el.spaceName,
                })
              );
              dispatch(clearAllChannelData());
              dispatch(clearAllThreadsData());
              dispatch(clearUnreadData());
              navigate(
                location.pathname.replace(
                  selectedLinkedWorkSpace.spaceName,
                  el.spaceName
                )
              );
            }}
          >
            <View
              style={[
                {
                  // color: theme.text.primary,
                  flexDirection: 'row',
                  // width: '89%',
                  height: 46,
                  justifyContent: 'center',
                  alignItems: 'center',
                  // gap: 7,
                },
              ]}
            >
              <CustomAvatar
                style={[styles.avatar, { marginLeft: 16 }]}
                userName={el.spaceName}
                //@ts-ignore
                source={el.icon ?? ''}
                title={imageTitle(el.spaceName, 1)}
                isDark
              />
              <Text
                numberOfLines={2}
                style={[
                  styles.selectedText,
                  {
                    width: '75%',
                    fontSize: 15,
                    ...theme.fontConfig.light,
                    justifyContent: 'flex-start',
                    marginLeft: 12,
                    // textAlign: 'center',
                  },
                ]}
              >
                {toTitleCase(el.spaceName)}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  // const popupTriggerContent = (
  //   <Hoverable>
  //     {({ hovered }) => (
  //       <div>
  //         <Popup
  //           arrow={false}
  //           position="right center"
  //           trigger={<></>}
  //           open={popupOpen}
  //           offsetX={68}
  //           offsetY={-54}
  //           on={['hover', 'click']}
  //           closeOnDocumentClick
  //         >
  //           {popupContent}
  //         </Popup>
  //       </div>
  //     )}
  //   </Hoverable>
  // );

  return (
    <CustomPopUp
      icon={
        <div
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            flex: 1,
            marginLeft: 1,
            backgroundColor: popupOpen ? '#ffffff33' : 'transparent',
          }}
          onMouseEnter={() => setpopupOpen(true)}
          onMouseLeave={() => setpopupOpen(false)}
        >
          {/* <Hoverable>
            {({ hovered }) => ( */}
          <div
            style={{
              width: 65,
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: 8,
              paddingBottom: 8,
              paddingLeft: 9,
              display: 'flex',
              flexDirection: 'row',
              cursor: 'pointer',
            }}
            ref={dt_tour_ref}
          >
            <CustomAvatar
              style={styles.avatar}
              userName={selectedLinkedWorkSpace?.customerName}
              source={''}
              title={imageTitle(selectedLinkedWorkSpace?.customerName, 1)}
              isDark
            />
            <Icon
              type="antdesign"
              color={isPharmConnect ? '#fff' : '#9BA4B3'}
              size={10}
              name="right"
            />
          </div>
          {/* )}
          </Hoverable> */}
        </div>
      }
      event={'hover'}
      content={popupContent}
      position={'right top'}
      arrow={false}
    />
  );
};

export default PrincipalSelectionDropDownButton;

const styles = EStyleSheet.create({
  avatar: {
    width: 35,
    height: 35,
    borderRadius: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 3,
  },
});
