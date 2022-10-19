import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { Button, Switch } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../../Assets';

interface AccountDetailsCardProps {
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  alias: string;
  accountType: boolean;
  showModal: boolean;
  setShowModal: (state: boolean) => void;
}

export const AccountDetailsCard: React.FC<AccountDetailsCardProps> = ({
  accountHolderName,
  bankName,
  accountNumber,
  ifsc,
  alias,
  accountType,
  showModal,
  setShowModal,
}) => {
  const renderDetails = (heading: string, value: string) => {
    return (
      <View style={styles.detailsContainer}>
        <Text style={styles.heading}>{heading}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    );
  };
  const renderAccountType = () => {
    return (
      <>
        {accountType ? (
          <View style={styles.accountContainer}>
            <LinearGradient
              colors={['#00C17F4A', '#00764E4A']}
              style={styles.gradient}
            >
              <Button
                uppercase={false}
                onPress={() => {}}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Primary Account</Text>
              </Button>
            </LinearGradient>
            <View style={styles.primaryContainer}>
              <TouchableOpacity onPress={() => {}}>
                <img
                  src={SVGS.DeleteRed}
                  height={14}
                  width={14}
                  style={{ marginRight: 10 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setShowModal(!showModal);
                }}
              >
                <img
                  src={SVGS.Edit}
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
                height={14}
                width={14}
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setShowModal(!showModal);
              }}
            >
              <img
                src={SVGS.Edit}
                height={14}
                width={14}
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
          </View>
        )}
      </>
    );
  };
  return (
    <View style={styles.container}>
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
    height: 20,
    borderRadius: 4,
    justifyContent: 'center',
  },
  button: {
    height: 20,
    borderRadius: 4,
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 9,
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
    paddingVertical: 25,
    paddingHorizontal: 25,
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
