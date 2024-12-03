import React, { useContext, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '../../BlurView';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import { textInputValidate } from '@zonofi/common';

interface RenameHierarchyModalProps {
  openDialog: boolean;
  closeDialog: () => void;
  hirarchyName: string;
  levels: string[];
  editName: (name: string, id: string) => void;
  groupsData: any;
  nodeName: string;
}

export const RenameHierarchyModal: React.FC<RenameHierarchyModalProps> = ({
  openDialog,
  closeDialog,
  hirarchyName,
  levels,
  editName,
  groupsData,
  nodeName,
}) => {
  const [value, setValue] = useState(
    groupsData.get(levels[levels.length - 1]).name
  );

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const path = `${nodeName}>${levels
    .map((item) => groupsData.get(`${item}`).name)
    .join('>')}`;

  return (
    <Modal transparent visible={openDialog}>
      <BlurView />
      <View style={styles.blur}>
        <View style={styles.container}>
          <Text style={styles.heading}>EDIT NAME</Text>
          <View style={styles.subContainer}>
            <Text style={styles.hirarchyName}>
              {`${hirarchyName} ${nodeName}`}
            </Text>
            <Text style={styles.hirarchyTree}>{path}</Text>
          </View>
          <View
            style={[styles.inputContainer, { borderColor: theme.input.border }]}
          >
            <TextInput
              placeholder="Enter Name"
              value={value}
              onChangeText={(text) => {
                if (textInputValidate(text).success) {
                  setValue(text);
                }
              }}
              style={[
                styles.inputStyle,
                fontConfig.default.segoeRegular,
                { color: theme.text.primary },
              ]}
              placeholderTextColor={theme.input.placeHolder}
            />
          </View>
          <View
            style={{
              height: '25%',
              width: '100%',
              justifyContent: 'space-between',
            }}
          >
            <Pressable
              style={styles.buttonContainer}
              onPress={() => {
                editName(value, levels[levels.length - 1]);
                closeDialog();
              }}
            >
              <LinearGradient
                colors={['#4481B4', '#22415A']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Update Name</Text>
              </LinearGradient>
            </Pressable>
            <Pressable
              style={styles.buttonContainer}
              onPress={() => closeDialog()}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  blur: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    backgroundColor: '#24252F',
    width: '32%',
    height: 515,
    alignItems: 'center',
    borderRadius: 22,
    justifyContent: 'space-evenly',
    paddingVertical: '5%',
  },
  buttonContainer: {
    width: '60%',
    height: 40,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 6,
  },
  buttonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontFamily: 'Fira Sans',
    fontSize: 17,
    textAlign: 'center',
    fontWeight: '600',
  },
  heading: {
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    fontSize: 14,
    color: '#9295A5',
    letterSpacing: 1.4,
  },
  hirarchyName: { fontFamily: 'Fira Sans', fontSize: 20, color: '#ffffff' },
  hirarchyTree: { fontFamily: 'Fira Sans', fontSize: 14, color: '#9295A5' },
  inputContainer: {
    borderRadius: 6,
    // borderColor: '#34353E',
    borderWidth: 1,
    padding: '2%',
    width: '60%',
    height: '15%',
    justifyContent: 'center',
  },
  subContainer: {
    alignItems: 'center',
    height: '15%',
    justifyContent: 'space-between',
  },
  inputStyle: {
    width: '100%',
    height: '100%',
    fontFamily: 'Fira Sans',
    fontSize: 18,
    color: '#FFFFFF',
  },
});
