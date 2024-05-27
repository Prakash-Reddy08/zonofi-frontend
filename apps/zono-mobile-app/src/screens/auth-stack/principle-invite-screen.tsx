import React, { useEffect, useState } from 'react';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  Avatar,
  BottomSheetModalWrapper,
  CustomText,
  GradientButton,
  PNGS,
  PrincipleInfoModal,
  SVGS,
  Strings,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import {
  StatusBar,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Pressable,
  Keyboard,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  InputKeyboardType,
  getPrincipalInvite,
  useAppSelector,
  useCreateWorkspaceMutation,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-easy-icon';

export const PrincipleInviteScreen = () => {
  const insets = useSafeAreaInsets();
  const [customerDetails, setCustomerDetails] = useState({});
  const getPrincipalInvites = useAppSelector(getPrincipalInvite);
  const [createWorkspace, createWorkspaceResponse] = useCreateWorkspaceMutation();

  const RenderItem = ({ item, index }) => {
    return (
      <View
        style={[
          globalStyles.pH20,
          globalStyles.borderRd16,
          globalStyles.mH16,
          globalStyles.mB8,
          {
            borderColor: colors['lightTheme'].background,
            borderWidth: 1,
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View
          style={[
            globalStyles.pV20,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            },
          ]}
        >
          <View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {getFormattedName(item?.senderWorkspace?.spaceName)}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.mT4,
                { color: colors['lightTheme'].textSecondaryGRey },
              ]}
            >
              {'ID: '}
              <Text style={{ color: colors['lightTheme'].textSecondary }}>
                {item?.customerDetails?.distributorCode}
              </Text>
            </Text>
          </View>
          {/* <View
            style={{ height: 40, width: 66, backgroundColor: 'red' }}
          ></View> */}
        </View>
        <Divider
          style={[
            globalStyles.divider,
            globalStyles.mH4,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View
            style={[
              globalStyles.pV20,
              { flexDirection: 'row', alignItems: 'center' },
            ]}
          >
            <Avatar
              title={item?.inviteeUser?.firstName}
              // profileUrl={item?.teamMember?.profilePic}
              styles={[{ marginHorizontal: 0 }]}
            />
            <View style={{ marginLeft: 12 }}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.lineHeight18,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                {getFormattedName(item?.inviteeUser?.firstName || '')}
              </Text>

              <Pressable onPress={() => {}}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.lineHeight14,
                    globalStyles.mT4,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                      letterSpacing: -0.12,
                    },
                  ]}
                >
                  {Strings.VIEW_DETS}
                </Text>
              </Pressable>
            </View>
          </View>
          <View>
            {item?.selected ? (
              <View
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: colors['lightTheme'].checkGreen,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <SVGS.Verified />
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    globalStyles.mL3,
                    {
                      color: colors['lightTheme'].checkGreen,
                    },
                  ]}
                >
                  {'Connected'}
                </Text>
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setCustomerDetails(item?.customerDetails);
                  principleInviteRef.current?.present();
                }}
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  backgroundColor: colors['lightTheme'].black,
                  borderRadius: 16,
                }}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    {
                      color: colors['lightTheme'].white,
                    },
                  ]}
                >
                  {Strings.CONNECT_NOW}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };
  const principleInviteRef = React.useRef<BottomSheetModal>(null);

  const snapPoints = React.useMemo(() => ['75%'], []);
  const aftersnapPoints = React.useMemo(() => ['100%'], []);
  const [inputText, setInputText] = React.useState('');
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);
  const [keyboardSelected, setKeyboardSelected] = React.useState(false);

  const handleKeyboardDidShow = () => {
    scrollViewRef.current?.scrollToEnd(true);
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardSelected(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardSelected(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  // const onConnectNow=()=>{
  //   createWorkspace({
  //     companyName: data.companyName,
  //     spaceName: data.companyName,
  //     companyEmail: inviteData?.buyer.email,
  //     gstin: firmDetails?.gstin,
  //     isoCountryCode: 'IN',
  //     defaultCurrencyCode: 'INR',
  //     timeZone: 'Asia/Kolkata',
  //     address: data.address,
  //   });
  // }

  return (
    <>
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <View style={{ flex: 1, marginTop: insets.top }}>
        <View
          style={{ marginTop: 46, paddingHorizontal: 32, marginBottom: 20 }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold24,
              { color: colors['lightTheme'].black },
            ]}
          >
            {'Sellers Invitations'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {'You have '}
            <Text style={{ color: colors['lightTheme'].secondaryBlack }}>
              {`${getPrincipalInvites?.length} invites,`}
            </Text>
            {' connect with them to sync the data.'}
          </Text>
        </View>

        <FlatList
          data={getPrincipalInvites}
          renderItem={({ item, index }) => (
            <RenderItem item={item} index={index} />
          )}
        />

        <TouchableOpacity style={{ bottom: 20 }}>
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              {
                color: colors['lightTheme'].brandiesBlue,
                textAlign: 'center',
                textDecorationLine: 'underline',
              },
            ]}
          >
            {Strings.LET_ME}
          </Text>
        </TouchableOpacity>
      </View>
      <BottomSheetModalWrapper
        ref={principleInviteRef}
        snapPoints={keyboardSelected ? aftersnapPoints : snapPoints}
        enablePanDownToClose={false}
        onBackdropPress={() => principleInviteRef.current?.close()}
        handleStyle={[
          globalStyles.borderRdTop16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        handleIndicatorStyle={{ width: 0 }}
      >
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          onKeyboardDidShow={handleKeyboardDidShow}
          keyboardShouldPersistTaps={'handled'}
          enableOnAndroid={true}
        >
          <BottomSheetView style={[globalStyles.flex1]}>
            <View
              style={[
                globalStyles.flex1,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pH20,
                ]}
              >
                <View
                  style={[
                    globalStyles.flex1,
                    globalStyles.alignItemsCenter,
                    globalStyles.mL20,
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold18,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {Strings.CONECT_SELLER}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => principleInviteRef.current?.close()}
                >
                  <Icon
                    type="antdesign"
                    name="close"
                    color={'#808285'}
                    size={28}
                  />
                </TouchableOpacity>
              </View>
              <View style={[globalStyles.pH60, globalStyles.mT4]}>
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    {
                      color: colors['lightTheme'].darkGrey,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {Strings.NEW_CONNECTION_REQUEST}
                </Text>
              </View>

              <View
                style={[
                  globalStyles.width100,
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.pV16,
                  globalStyles.mV23,
                  { backgroundColor: colors['lightTheme'].silverGray },
                ]}
              >
                <SVGS.HorizontalLogo height={30} width={88} />
                <View
                  style={{
                    alignItems: 'center',
                    width: 1,
                    height: 30,
                    backgroundColor: '#DFE0E0',
                    marginHorizontal: 12,
                  }}
                />
                <Image
                  source={PNGS.PrincipleDemo}
                  style={{ width: 88, height: 36 }}
                />
              </View>
              <View style={[globalStyles.pH28]}>
                <CustomText
                  titleText={Strings.CUSTOMER_CODE}
                  valueText={customerDetails?.distributorCode}
                />
                <CustomText
                  titleText={Strings.Y_FIRM_NAME}
                  valueText={customerDetails?.companyName}
                />
                <CustomText
                  titleText={Strings.CONNECT_NAME}
                  valueText={customerDetails?.name}
                />
                <CustomText
                  titleText={Strings.MOBILE_NUMBER}
                  valueText={`+91 ${customerDetails?.telephone?.substring(3)}`}
                />
              </View>

              <AnimatedTextInput
                ref={inputRef}
                value={customerDetails?.gstin ? customerDetails?.gstin : ''}
                label={Strings.GST_OPTIONAL}
                onChangeText={(text) => setInputText(text)}
                onValidate={(valid) => {}}
                maxLength={16}
                containerStyle={[
                  globalStyles.width86,
                  globalStyles.mB8,
                  { alignSelf: 'center' },
                ]}
                keyboardType={InputKeyboardType.EMAIL}
              />

              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.mV16,
                  {
                    color: colors['lightTheme'].darkGrey,
                    textAlign: 'center',
                  },
                ]}
              >
                {Strings.CLICK_TO_AGREE}
              </Text>

              <GradientButton
                onPress={onConnectNow}
                text={Strings.CONNECT_NOW}
                isLoading={false}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                containerStyle={[
                  globalStyles.borderRd10,
                  globalStyles.pV16,
                  globalStyles.alCentJcCenter,
                  globalStyles.mH16,
                ]}
              />

              <TouchableOpacity>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.mV14,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                      textAlign: 'center',
                      textDecorationLine: 'underline',
                    },
                  ]}
                >
                  {Strings.LET_ME}
                </Text>
              </TouchableOpacity>
            </View>
          </BottomSheetView>
        </KeyboardAwareScrollView>
      </BottomSheetModalWrapper>
    </>
  );
};
