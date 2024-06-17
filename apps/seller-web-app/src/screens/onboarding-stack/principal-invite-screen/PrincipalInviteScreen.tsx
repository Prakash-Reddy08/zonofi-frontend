import React, { useContext, useEffect, useState } from 'react';
import { PatternedBackdrop, Z_SVGS } from '@zonofi/seller-design-system';
import {
  dispatch,
  PrincipalInvite,
  authenticate,
  getPrincipalInvite,
  getUserData,
  updateUser,
  useAcceptPrincipalInviteMutation,
  useAppSelector,
  useCreateWorkspaceMutation,
  useLazyGetWorkspaceQuery,
  useLazyGetUserPermissionsQuery,
} from '@zonofi/seller-rtk-store';
import { Button, SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { Image, Text } from 'react-native';
import { StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-dom';

export const PrincipalInviteScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [customerDetails, setCustomerDetails] = useState<PrincipalInvite>(null);
  const principalInvites = useAppSelector(getPrincipalInvite);
  const [createWorkspace, createWorkspaceResponse] =
    useCreateWorkspaceMutation();
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const [fetchWorkspaces] = useLazyGetWorkspaceQuery();

  const [getUserPermissions, getUserPermissionsResponse] =
    useLazyGetUserPermissionsQuery();

  const user = useAppSelector(getUserData);

  useEffect(() => {
    setCustomerDetails(principalInvites[0]);
  }, [principalInvites]);

  const onConnectNow = () => {
    const address = [
      customerDetails?.customerDetails?.physicalAddress.address1,
      customerDetails?.customerDetails?.physicalAddress.address2,
    ]
      .filter(Boolean)
      .join(', ');

    const completeAddress = {
      formatted: address,
      country: 'India',
      city: customerDetails?.customerDetails?.cityName ?? '',
      postcode: customerDetails?.customerDetails?.postalCode ?? '',
    };

    createWorkspace({
      companyName: customerDetails?.customerDetails?.companyName,
      spaceName: customerDetails?.customerDetails?.companyName,
      companyEmail: customerDetails?.customerDetails?.email ?? '',
      gstin: customerDetails?.customerDetails?.gstin,
      isoCountryCode: 'IN',
      defaultCurrencyCode: 'INR',
      timeZone: 'Asia/Kolkata',
      address: completeAddress,
    })
      .unwrap()
      .then((res) => {
        acceptPrincipalInvite({
          inviteId: customerDetails?.id,
          workspaceId: res?.id,
          phoneNumber: user?.mobile,
        });
        dispatch(
          updateUser({
            ...user,
            firstName: customerDetails?.customerDetails?.name,
          })
        );
      });
  };

  useEffect(() => {
    if (acceptPrincipalInviteResponse?.isSuccess) {
      if (acceptPrincipalInviteResponse?.data?.success) {
        getUserPermissions()?.then((res) => {
          fetchWorkspaces().then(() => {
            dispatch(authenticate());
          });
        });
      }
    }
  }, [acceptPrincipalInviteResponse]);

  const renderItem = (heading: string, info: string, width: string) => {
    return (
      <View
        style={[
          styles.detailsItem,
          // @ts-ignore
          { width: width },
        ]}
      >
        <Text
          style={[
            styles.detailsHeading,
            { color: colors.eerieBlack.opacity40 },
            { ...theme.fontConfig.bold },
          ]}
        >
          {heading?.length !== 0 ? heading : '-'}
        </Text>
        <Text style={[styles.detailsInfo, { ...theme.fontConfig.semiBold }]}>
          {info?.length !== 0 ? info : '-'}
        </Text>
      </View>
    );
  };

  return (
    <PatternedBackdrop>
      <View style={styles.root}>
        <View style={styles.logos}>
          <Image
            source={{
              uri: SHARED_SVGS.ZotokCircle,
            }}
            style={{
              borderColor: colors.chineseWhite.opacity40,
              height: 'auto',
              width: '100%',
              minHeight: 100,
              maxWidth: 100,
            }}
          />
        </View>
        <View style={styles.message}>
          <Text style={[styles.messageTitle, { ...theme.fontConfig.bold }]}>
            Accept Invite
          </Text>
          <Text style={[styles.messageDesc, { ...theme.fontConfig.regular }]}>
            <Text>
              Hello, You are invited by{' '}
              <Text style={{ ...theme.fontConfig.semiBold }}>
                {customerDetails?.senderWorkspace?.spaceName}
              </Text>{' '}
              to be part of{' '}
              <Text style={{ ...theme.fontConfig.semiBold }}>
                Zono Digital 2.0
              </Text>{' '}
              <br />
              Digital Supply Chain Network.
            </Text>
          </Text>
        </View>
        <View style={styles.details}>
          <View style={styles.detailsRow1}>
            {renderItem(
              'Customer Code',
              customerDetails?.customerDetails?.distributorCode,
              '48%'
            )}
            {renderItem(
              'GST Number',
              customerDetails?.customerDetails?.gstin,
              '48%'
            )}
          </View>
          <View style={styles.detailsRow2}>
            {renderItem(
              'Firm Name',
              customerDetails?.customerDetails?.companyName,
              '100%'
            )}
          </View>
          <View style={styles.detailsRow3}>
            {renderItem(
              'Mobile Number',
              '+91 ' + customerDetails?.phone?.slice(3),
              '48%'
            )}
            {renderItem(
              'Email Id',
              customerDetails?.customerDetails?.email,
              '48%'
            )}
          </View>
        </View>
        <View style={styles.button}>
          <Button
            variant={'gradient'}
            isLoading={createWorkspaceResponse?.isLoading}
            text={'Connect to Seller'}
            onPress={onConnectNow}
            plainColor={colors.chineseWhite.primary}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              {
                ...theme.fontConfig.bold,
                color: colors.white.color,
              },
            ]}
            outerStyle={styles.buttonOuter}
          />
        </View>
      </View>
    </PatternedBackdrop>
  );
};
const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    paddingHorizontal: 55,
    paddingVertical: 45,
    borderRadius: 10,
    // @ts-ignore
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  logos: {
    flexDirection: 'row',
    justifyContent: 'center',
    // @ts-ignore
    marginBottom: '2rem',
  },
  logo1: {
    // @ts-ignore
    marginRight: '2rem',
  },
  logo2: {
    // @ts-ignore
    marginLeft: '2rem',
  },
  divider: {
    borderWidth: 1,
  },
  message: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 20,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 14,
    textAlign: 'center',
  },
  details: {
    marginVertical: 40,
    alignItems: 'flex-start',
  },
  detailsRow1: {
    flexDirection: 'row',
    width: '100%',
    // @ts-ignore
    marginBottom: '2rem',
  },
  detailsRow2: {
    flexDirection: 'row',
    width: '100%',
    // @ts-ignore
    marginBottom: '2rem',
  },
  detailsRow3: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 40,
    // @ts-ignore
    marginBottom: '1rem',
  },
  detailsItem: {
    alignItems: 'flex-start',
  },
  detailsHeading: {
    fontSize: 12,
  },
  detailsInfo: {
    fontSize: 14,
  },
  detailsError: {
    fontSize: 12,
    alignItems: 'center',
    display: 'flex',
  },
  button: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'stretch',
    // justifyContent: 'space-between',
    marginBottom: 10,
  },
  buttonOuter: {
    marginLeft: 5,
    flex: 1,
  },
  buttonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  loginBtn: {
    marginRight: 5,
    // @ts-ignore
    border: '1px solid #5281B0',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
  },
  loginBtnText: {
    color: '#5281B0',
    textAlign: 'center',
    fontSize: 16,
  },
  tandc: {
    fontSize: 13,
    textAlign: 'center',
  },
  note: {
    fontSize: 12,
  },
  tandcLink: {
    color: colors.apple.secondary,
    textDecorationLine: 'underline',
  },
});
