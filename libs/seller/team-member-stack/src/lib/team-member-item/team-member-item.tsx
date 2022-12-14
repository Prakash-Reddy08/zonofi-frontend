import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { CustomerGroup } from '@zonofi/seller-rtk-store';
import {
  Avatar,
  colors,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  fontConfig,
  TeamInviteStatus,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { InviteOptionsModal } from '../invite-options-modal/invite-options-modal';

/* eslint-disable-next-line */
export interface TeamMemberItemProps {
  name: string;
  profilePic: string;
  mobile: string;
  routes: CustomerGroup[];
  inviteType: string;
  userRole: string;
  id: string;
  userId: string;
  inviteStatus: string;
}

export const TeamMemberItem: React.FC<TeamMemberItemProps> = ({
  name,
  profilePic,
  mobile,
  routes,
  inviteType,
  userRole,
  id,
  userId,
  inviteStatus,
}) => {
  const formattedMobile = `+${mobile.slice(1, 3)} ${mobile.slice(3)}`;
  const displayedRoutes = routes.slice(0, 2);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = () => {
    bottomSheetModalRef.current?.present();
  };
  const closeModal = () => {
    bottomSheetModalRef.current?.close();
  };

  return (
    <View style={styles.container}>
      <View style={styles.rowCenter}>
        <View style={styles.imageStyle}>
          {inviteStatus === TeamInviteStatus.ACCEPTED ? (
            <Avatar
              title={_.startCase(name)}
              profileUrl={profilePic}
              size={48}
            />
          ) : (
            <Icon
              type="font-awesome5"
              name="user-alt"
              size={25}
              color={colors.darkGunmetal.color}
            />
          )}
        </View>
        <View style={{ paddingHorizontal: wp(3) }}>
          <View style={styles.rowCenter}>
            <Text style={styles.boldText}>
              {_.startCase(_.camelCase(name))}
            </Text>
            {userRole === 'admin' && (
              <View
                style={[
                  styles.routeContainer,
                  {
                    backgroundColor: colors.pearlAqua.color,
                    borderColor: colors.pearlAqua.color,
                  },
                ]}
              >
                <Text style={[styles.routeText, { color: colors.black.color }]}>
                  {userRole}
                </Text>
              </View>
            )}
            {inviteType === 'teamowner' && (
              <View
                style={[
                  styles.routeContainer,
                  {
                    backgroundColor: colors.pearlAqua.color,
                    borderColor: colors.pearlAqua.color,
                  },
                ]}
              >
                <Text style={[styles.routeText, { color: colors.black.color }]}>
                  {inviteType}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.lightText}>{formattedMobile}</Text>
          <View style={styles.rowCenter}>
            {displayedRoutes.map((item) => {
              return (
                <View style={styles.routeContainer} key={item.customerGroupId}>
                  <Text style={styles.routeText}>{item.customerGroupName}</Text>
                </View>
              );
            })}
            {routes.length > 2 && (
              <Text style={styles.italicText}>
                {`& ${routes.length - 2} more`}
              </Text>
            )}
          </View>
        </View>
      </View>
      {userRole !== 'admin' && (
        <TouchableOpacity onPress={presentModal}>
          <Icon
            type={'entypo'}
            name={'dots-three-vertical'}
            color={colors.manatee.color}
            size={18}
          />
        </TouchableOpacity>
      )}
      <InviteOptionsModal
        ref={bottomSheetModalRef}
        id={id}
        userId={userId}
        inviteStatus={inviteStatus}
        closeModal={closeModal}
        mobile={mobile}
        name={name}
        routes={routes}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(1),
    alignItems: 'center',
  },
  imageStyle: {
    width: hvp(50),
    height: hvp(50),
    borderRadius: hvp(25),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: colors.darkGunmetal.color,
    borderWidth: 4,
    backgroundColor: colors.manatee.color,
  },
  routeContainer: {
    paddingVertical: hp(0.3),
    paddingHorizontal: wp(1),
    marginHorizontal: wp(1),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    borderColor: colors.paleCyan.color,
    borderWidth: 1,
    backgroundColor: colors.gunMetal.secondary,
  },
  routeText: {
    ...fontConfig.default.semiBold,
    fontSize: 10,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: colors.white.color,
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  boldText: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  italicText: {
    ...fontConfig.default.italic,
    fontSize: 10,
    color: colors.manatee.color,
  },
});

export default TeamMemberItem;
