import React, { useContext } from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { Button, Switch } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../../Assets';
import { ThemeContext } from '@zonofi/shared';

interface AccountDetailsCardProps {
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  alias: string;
  accountType: boolean;
}

export const AccountDetailsCard: React.FC<AccountDetailsCardProps> = ({
  accountHolderName,
  bankName,
  accountNumber,
  ifsc,
  alias,
  accountType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const renderDetails = (heading: string, value: string) => {
    return (
      <View style={styles.detailsContainer}>
        <Text
          style={[
            styles.heading,
            {
              color: theme.enableEdit ? theme.input.label : theme.text.primary,
            },
          ]}
        >
          {heading}
        </Text>
        <Text style={(styles.value, { color: theme.input.label })}>
          {value}
        </Text>
      </View>
    );
  };
  const renderAccountType = () => {
    return (
      <View>
        {accountType ? (
          <View style={[styles.accountContainer]}>
            <LinearGradient
              colors={
                theme.enableEdit
                  ? ['#00C17F4A', '#00764E4A']
                  : ['#50d999', '#00C17F']
              }
              style={styles.gradient}
            >
              <Button
                uppercase={false}
                onPress={() => {}}
                style={styles.button}
              >
                <Text
                  style={[
                    styles.buttonText,
                    { color: theme.enableEdit ? '#00FFA7' : '#fff' },
                  ]}
                >
                  Primary Account
                </Text>
              </Button>
            </LinearGradient>
            <View style={styles.primaryContainer}>
              <TouchableOpacity onPress={() => {}}>
                <img
                  src={SVGS.DeleteRed}
                  alt=""
                  height={14}
                  width={14}
                  style={{ marginRight: 10 }}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {}}>
                <img
                  src={SVGS.Edit}
                  alt=""
                  height={14}
                  width={14}
                  style={{ marginRight: 10 }}
                />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.secondaryContainer}>
            <TouchableOpacity onPress={() => {}}>
              <img
                src={SVGS.Delete}
                alt=""
                height={14}
                width={14}
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {}}>
              <img
                src={SVGS.Edit}
                alt=""
                height={14}
                width={14}
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.enableEdit
            ? '#21222B'
            : theme.linearGradient.secondary,
        },
      ]}
    >
      {renderDetails('Account Holder Name: ', accountHolderName)}
      {renderDetails('Bank Name: ', bankName)}
      {renderDetails('Account Number: ', accountNumber)}
      {renderDetails('IFSC: ', ifsc)}
      {renderDetails('Alias: ', alias)}
      {renderAccountType()}
    </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: { flexDirection: 'row' },
  heading: {
    color: '#9295A5',
    fontSize: 14,
    fontFamily: 'Fira Sans, Regular',
  },
  value: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Fira Sans, Regular',
  },
  accountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gradient: {
    height: 28,
    borderRadius: 4,
    justifyContent: 'center',
  },
  button: {
    height: 20,
    borderRadius: 4,
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 11,
    fontFamily: 'Fira Sans, Regular',
    color: '#00FFA7',
    textAlignVertical: 'center',
  },
  container: {
    backgroundColor: '#21222B',
    width: '37%',
    height: '100%',
    borderRadius: 8,
    marginRight: '1%',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  primaryContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  secondaryContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
