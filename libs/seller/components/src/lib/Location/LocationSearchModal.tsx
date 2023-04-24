import React from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Dimensions,
  Platform,
  StyleSheet,
} from 'react-native';
//todo
import Modal from 'react-native-modal';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// removed seller store

// import { IAutoCompletePayload } from '@zonofi/seller-store';
import { isWeb } from '@zonofi/seller-helpers';

const modalHeight = Dimensions.get('screen').height;
const width = Dimensions.get('screen').width;

interface LocationSearchModalProps {
  closeModal: () => void;
  searchText: string;
  handleSearchInput: (arg: string) => void;
  isModalVisible: boolean;
  //IAutoCompletePayload
  searchData: any[];
  onHandleCurrentLocation: () => void;
  onClearText: () => void;
  onSelection: (arg: any) => void;
}

const LocationSearchModal = (props: LocationSearchModalProps) => {
  const {
    isModalVisible,
    closeModal,
    handleSearchInput,
    searchText,
    onHandleCurrentLocation,
    onClearText,
    searchData,
    onSelection,
  } = props;
  const theme: any = useTheme();
  const { colors, fonts, fontSize } = theme;
  const inputStyle = isWeb() ? { outline: 'none' } : null;
  return (
    <View>
      <Modal
        isVisible={isModalVisible}
        onBackButtonPress={closeModal}
        onBackdropPress={closeModal}
        onSwipeComplete={closeModal}
        swipeDirection="down"
        swipeThreshold={50}
        // onSwipeCancel={() => this.handleCropModal(false)}
        style={{
          margin: 0,
          overflow: 'hidden',
          justifyContent: 'flex-end',
          position: 'absolute',
          height: modalHeight,
          width: width,
        }}
        useNativeDriver={true}
        hideModalContentWhileAnimating
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'android' ? undefined : 'position'}
          enabled
        >
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: colors.bgColor1 },
            ]}
          >
            <View
              style={[styles.panelSymbol, { backgroundColor: colors.bgColor2 }]}
            />
            <Text
              style={[fonts.semiBold, fontSize.h3, { color: colors.white }]}
            >
              Search your Location
            </Text>
            <View>
              <View
                style={[
                  styles.inputContainer,
                  { backgroundColor: colors.bgColor2 },
                ]}
              >
                <Icon
                  name="search"
                  style={{
                    fontSize: 25,
                    color: colors.white,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                />
                <TextInput
                  placeholder="Enter your area name"
                  placeholderTextColor={colors.textColor2}
                  //autoFocus={true}
                  onChangeText={(text) => handleSearchInput(text)}
                  value={searchText}
                  style={[
                    styles.textInputStyle,
                    fontSize.p2,
                    fonts.regular,
                    inputStyle,
                    { color: colors.white },
                  ]}
                />
              </View>
              {searchText !== '' && (
                <TouchableOpacity
                  style={[
                    styles.searchIconView,
                    { backgroundColor: colors.black },
                  ]}
                  onPress={onClearText}
                >
                  <Icon
                    name="ios-close"
                    style={{
                      fontSize: 20,
                      color: colors.buttonColor,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  />
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              onPress={onHandleCurrentLocation}
              style={{
                flexDirection: 'row',
                marginVertical: 12,
                alignItems: 'center',
              }}
            >
              <Icon
                name="my-location"
                style={{
                  color: colors.white,
                  fontSize: 28,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
              <Text
                style={[
                  styles.locTextStyle,
                  fontSize.p2,
                  fonts.semiBold,
                  { color: colors.buttonColor },
                ]}
              >
                Use your current location
              </Text>
            </TouchableOpacity>
            <ScrollView keyboardShouldPersistTaps="always">
              {searchData.map((item: any, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      onSelection(item.place_id);
                    }}
                  >
                    <View style={{ flexDirection: 'row' }}>
                      <Icon
                        name="md-location-sharp"
                        style={[styles.icon, { color: colors.white }]}
                      />
                      <View>
                        <Text
                          style={[
                            styles.locationTitleText,
                            fontSize.p2,
                            fonts.semiBold,
                            { color: colors.white },
                          ]}
                        >
                          {item.structured_formatting.main_text}
                        </Text>
                        <Text
                          style={[
                            styles.locationSubTitleText,
                            fontSize.p1,
                            fonts.regular,
                            { color: colors.textColor2 },
                          ]}
                        >
                          {item.structured_formatting.secondary_text}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        width: '100%',
                        height: 1,
                        backgroundColor: colors.textColor2,
                        marginVertical: 15,
                        marginHorizontal: 10,
                      }}
                    />
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};
const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    borderRadius: 25,
    height: modalHeight * 0.82,
    paddingHorizontal: 18,
  },
  panelSymbol: {
    width: 100,
    height: 6,
    borderRadius: 4,
    alignSelf: 'center',
    marginVertical: 20,
  },
  inputContainer: {
    width: Platform.OS === 'web' ? '93%' : '100%',
    height: 40,
    marginVertical: 12,
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInputStyle: {
    paddingVertical: 0,
    paddingLeft: 5,
    width: '93%',
  },
  locTextStyle: {
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconView: {
    position: 'absolute',
    right: 8,
    top: 20,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 35,
  },
  locationTitleText: {
    paddingLeft: 6,
  },
  locationSubTitleText: {
    paddingLeft: 6,
  },
});
export default LocationSearchModal;
