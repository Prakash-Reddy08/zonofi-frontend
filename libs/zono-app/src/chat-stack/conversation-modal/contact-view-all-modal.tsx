import { forwardRef, Ref, useMemo } from 'react';
import { View } from 'react-native';
import {
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {
  Avatar,
  BottomSheetModalWrapper,
  Divider,
  Text,
  TouchableEvent,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { ContactItem, MessageEnvelope } from '@zonofi/common';
import { parsePhoneFromVCard } from '../../helpers';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';
import Clipboard from '@react-native-clipboard/clipboard';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';

interface ContactViewAllModalProps {
  envelope: MessageEnvelope;
  onClose: () => void;
}

export const ContactViewAllModal = forwardRef(
  (props: ContactViewAllModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, onClose } = props;
    const { message } = envelope || {};
    const { contact, user, userDetails } = message || {};

    const contactData = useMemo(() => {
      if (!contact) return [];
      const contacts = Array.isArray(contact) ? contact : [contact];
      return contacts.map((item) => ({
        displayName: item.displayName,
        vcard: item.vcard,
        phoneNumber: parsePhoneFromVCard(item.vcard || ''),
      }));
    }, [contact]);

    const onCopyContactPress = (contact: ContactItem) => {
      if (contact?.phoneNumber) {
        Clipboard.setString(contact.phoneNumber);

        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.PHONE_NUMBER_COPIED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        enablePanDownToClose={false}
        enableDynamicSizing
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          style={[
            globalStyles.borderRdTop16,
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.p16, globalStyles.flex1]}>
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.gap8,
                globalStyles.mB36,
              ]}
            >
              <TouchableEvent onPress={onClose}>
                <SVGS.CrossBlack width={20} height={20} />
              </TouchableEvent>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.SHARED_CONTACTS_BY}
              </Text>

              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.gap8,
                  globalStyles.mT2,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {user?.fName || userDetails?.firstName}
                </Text>
                <Avatar
                  size={30}
                  title={user?.fName || userDetails?.firstName || '-'}
                  styles={[globalStyles.mH0]}
                  labelStyles={[globalStyles.ttHovesMedium13]}
                />
              </View>
            </View>

            <BottomSheetFlatList
              data={contactData}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                  <View
                    style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}
                  >
                    <Avatar
                      size={36}
                      title={item?.displayName || '-'}
                      styles={[globalStyles.mH0]}
                    />
                    <View style={[globalStyles.gap4]}>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          { color: colors['lightTheme'].black },
                        ]}
                      >
                        {item?.displayName || '-'}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesRegular12,
                          { color: colors['lightTheme'].dimGray },
                        ]}
                      >
                        {item?.phoneNumber || '-'}
                      </Text>
                    </View>
                  </View>

                  {item?.phoneNumber && (
                    <TouchableEvent onPress={() => onCopyContactPress(item)}>
                      <Icon
                        type={'material'}
                        name={'content-copy'}
                        color={colors['lightTheme'].dimGray}
                        size={20}
                      />
                    </TouchableEvent>
                  )}
                </View>
              )}
              ItemSeparatorComponent={() => (
                <Divider
                  style={[
                    globalStyles.mV12,
                    { backgroundColor: colors['lightTheme'].mistGray },
                  ]}
                />
              )}
              contentContainerStyle={[globalStyles.pB100]}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
