import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from 'expo-blur';
import closeIcon from '../../../Assets/closeIcon.svg';
import ItemListLayout from './ItemListLayout';
import ConfirmModal from './ConfirmModal';
import Header from './Header';
import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { isWeb } from '../../../Common/Utils/config';
import { Strings } from '../constants';
import Correct from '../../../Common/Components/Icons/Correct';
import { useTheme } from 'react-native-paper';
import { connect } from 'react-redux';
import { userOperations } from '../../../State/Ducks/User';
import { ekycOperations } from '../../../State/Ducks/Ekyc';
import { workspacesOperations } from '../../../State/Ducks/Workspaces';
import { FloatingTextInput } from '../../../Common/Components/FloatingTextInput';
import { KYCStatusEnum } from '../types/enums';

const isWebPlatform = isWeb();

const dummyBank = [
  { id: 1, name: 'HDFC Bank' },
  { id: 2, name: 'SBI Bank' },
  { id: 3, name: 'Paytm Bank' },
  { id: 4, name: 'Canara Bank' },
  { id: 5, name: 'Axis Bank' },
  { id: 6, name: 'Indian Bank' },
  { id: 7, name: 'Grameen Bank' },
  { id: 8, name: 'Syndicate Bank' },
  { id: 9, name: 'Punjab Bank' },
  { id: 10, name: 'SBH Bank' },
  { id: 11, name: 'ICICI Bank' },
  { id: 12, name: 'City Bank' },
];

const dummyBranch = [
  { id: 1, name: 'Malkgri', subText: 'Hyd' },
  { id: 2, name: 'Golkonda', subText: 'Hyd' },
  { id: 3, name: 'Chotuppal,Local-59', subText: 'Bhongiri' },
  { id: 4, name: 'Malkgri', subText: 'Hyd' },
  { id: 5, name: 'Chotuppal,Global-566', subText: 'Yadhadri' },
  { id: 6, name: 'Malkgri', subText: 'Chennai' },
  { id: 7, name: 'Malkgri', subText: 'Hyd' },
  { id: 8, name: 'Malkgri', subText: 'Hyd' },
  { id: 9, name: 'Golkonda', subText: 'Hyd' },
  { id: 10, name: 'Chotuppal,Local-59', subText: 'Bhongiri' },
  { id: 11, name: 'Malkgri', subText: 'Hyd' },
  { id: 12, name: 'Chotuppal,Global-566', subText: 'Yadhadri' },
  { id: 13, name: 'Malkgri', subText: 'Chennai' },
  { id: 14, name: 'Malkgri', subText: 'Hyd' },
];

const BankDetails = ({
  setCurrentStep,
  workspaceId,
  getEkycDetails,
  ekycData,
  updateBankDetails,
  workspaceData,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  const [bankAccountNo, setBankAccountNo] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showBankList, setShowBankList] = useState(false);
  const [showBranchList, setShowBranchList] = useState(false);
  const [selectedBank, setSelectedBank] = useState({ name: '' });
  const [selectedBranch, setSelectedBranch] = useState({
    name: '',
    subText: '',
  });
  const [showCheckBank, setShowCheckBank] = useState(false);
  const [showCheckBranch, setShowCheckBranch] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e, callback) => {
    callback(e);
  };

  const handleBankDropdown = () => {
    setShowBranchList(false);
    setShowBankList(!showBankList);
  };

  const handleBranchDropdown = () => {
    setShowBankList(false);
    setShowBranchList(!showBranchList);
  };

  const validateBankAccount = (text) => {
    if (Strings.BANK_ACCOUNT_REGEX.test(text)) {
      return true;
    }
    return false;
  };

  const validateBankIfsc = (text) => {
    if (Strings.BANK_IFSC_REGEX.test(text)) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    setBankAccountNo(getBankAccountData()?.bankAccountNumber);
    setIfscCode(getBankAccountData()?.IFSCCode);
  }, [ekycData]);

  const getBankAccountData = () => {
    const data = ekycData?.kycSteps;
    const bankObj = data?.filter(
      (item) => item?.kycStepType === KYCStatusEnum.BANK,
    );
    return bankObj?.[0];
  };

  const getEkycData = async () => {
    try {
      const payload: any = {
        workspaceId: workspaceId,
        includeStep: true,
      };
      const response: any = await getEkycDetails(payload);
    } catch (error) {
      console.log('error');
    }
  };

  const saveBankAccountDetails = async () => {
    setIsLoading(true);
    const bankAccountObj = {
      workspaceId: workspaceId,
      accountNumber: bankAccountNo,
      IFSCCode: ifscCode,
      isUsedForSettlement: true,
    };
    const response = await updateBankDetails(bankAccountObj);
    if (response.status === 200) {
      getEkycData();
      setIsLoading(false);
    } else {
      console.log('Error in posting bank details');
    }
  };
  const handleSubmit = () => {
    if (validateBankAccount(bankAccountNo)) {
      if (validateBankIfsc(ifscCode)) {
        saveBankAccountDetails();
      } else {
        AlertMessage(Strings.IFSC_WRONG, Strings.IFSC_WRONG_TOAST_TEXT);
      }
    } else {
      AlertMessage(
        Strings.ACCOUNT_NUMBER_WRONG_TITLE,
        Strings.ACCOUNT_NUMBER_WRONG_TOAST_TEXT,
      );
    }
  };

  const modalButtons = () => {
    return (
      <>
        {/* Continue Button */}
        {showCheckBank && !showBankList && showCheckBranch && !showBranchList && (
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradientModal}>
            <TouchableOpacity
              onPress={() => {
                setShowModal(false);
                setShowConfirmModal(true);
              }}
              style={styles.startButtonContainer}>
              <Text style={styles.buttonText}>{Strings.CONTINUE_BUTTON}</Text>
            </TouchableOpacity>
          </LinearGradient>
        )}

        {/* Cancel Button */}
        {showCheckBank && !showBankList && showCheckBranch && !showBranchList && (
          <TouchableOpacity
            onPress={() => {
              setShowModal(false);
            }}
            style={styles.cancelButtonContainer}>
            <Text
              style={[
                styles.buttonText,
                {
                  color: colors.textColor2,
                },
              ]}>
              {Strings.CANCEL_BUTTON}
            </Text>
          </TouchableOpacity>
        )}
      </>
    );
  };
  const bankIfscModal = () => {
    return (
      <Modal animationType="fade" transparent visible={showModal}>
        <BlurView intensity={100} style={styles.modalBackground}>
          <View style={isWebPlatform ? styles.modal : styles.modalMobile}>
            {isWebPlatform ? (
              <View style={styles.modalHeader}>
                <View style={styles.headerText}>
                  <Text style={styles.detailsTitleModal}>
                    {Strings.IFSC_MODAL_HEADER}
                  </Text>
                </View>
                <View style={styles.clearIconContainer}>
                  <TouchableOpacity
                    style={styles.clearIcon}
                    onPress={() => setShowModal(false)}>
                    <img src={closeIcon} />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.header}>
                <Header
                  gstin={workspaceData?.businessDetails?.gstin ?? ''}
                  name={workspaceData?.businessDetails?.legalName ?? ''}
                  currentStep={3}
                  setCurrentStep={setCurrentStep}
                  showBack={true}
                />
              </View>
            )}

            {/* Bank Name dropdown */}
            <View style={styles.modalViewInput}>
              <TouchableOpacity
                onPress={() => handleBankDropdown()}
                style={styles.checkCircleView}>
                <View style={styles.modalInputContainer}>
                  <Text style={styles.detailsSubTextDropdown}>
                    {Strings.BANK_NAME}
                  </Text>
                  <Text style={styles.textInputModal}>{selectedBank.name}</Text>
                </View>
                {showCheckBank && <Correct width="26" height="26" />}
              </TouchableOpacity>
            </View>
            {showBankList && (
              <View style={styles.dropdown}>
                <View style={styles.dropdownList}>
                  <ScrollView
                    style={{ width: '100%' }}
                    contentContainerStyle={styles.containerStyle}>
                    {dummyBank.map((item) => {
                      return (
                        <ItemListLayout
                          key={item.id}
                          setShowCheck={setShowCheckBank}
                          setShowList={setShowBankList}
                          setSelectedItem={setSelectedBank}
                          item={item}
                          isBank={true}
                        />
                      );
                    })}
                  </ScrollView>
                </View>
              </View>
            )}

            {/* Branch name dropdown */}
            {!showBankList && (
              <View style={styles.modalViewInput}>
                <TouchableOpacity
                  onPress={() => handleBranchDropdown()}
                  style={styles.checkCircleView}>
                  <View style={styles.modalInputContainer}>
                    <Text style={styles.detailsSubTextDropdown}>
                      {Strings.BRANCH_NAME}
                    </Text>
                    <Text style={styles.textInputModal}>
                      {selectedBranch.name}
                    </Text>
                    <Text style={styles.branchSubText}>
                      {selectedBranch.subText}
                    </Text>
                  </View>
                  {showCheckBranch && <Correct width="26" height="26" />}
                </TouchableOpacity>
              </View>
            )}
            {showBranchList && (
              <View style={styles.dropdown}>
                <View
                  style={[styles.dropdownList, styles.branchDropdownHeight]}>
                  <ScrollView
                    style={{ width: '100%' }}
                    contentContainerStyle={styles.containerStyle}>
                    {dummyBranch.map((item) => {
                      return (
                        <ItemListLayout
                          key={item.id}
                          setShowCheck={setShowCheckBranch}
                          setShowList={setShowBranchList}
                          setSelectedItem={setSelectedBranch}
                          item={item}
                          isBank={false}
                        />
                      );
                    })}
                  </ScrollView>
                </View>
              </View>
            )}

            {/* IFSC Field */}
            {showCheckBank &&
              !showBankList &&
              showCheckBranch &&
              !showBranchList && (
                <View style={styles.modalViewInput}>
                  <View>
                    <Text style={styles.detailsSubTextDropdown}>
                      {Strings.IFSC_CODE}
                    </Text>
                    <Text style={styles.textInputModal}>HDFC00507</Text>
                  </View>
                </View>
              )}
            {isWebPlatform ? (
              modalButtons()
            ) : (
              <View style={styles.modalMobileButtons}>{modalButtons()}</View>
            )}
          </View>
        </BlurView>
      </Modal>
    );
  };

  return (
    <View style={styles.bankDetailsContainer}>
      <View style={styles.bankDetailsHeader}>
        <Text style={styles.bankHeader}>{Strings.BANK_HEADER}</Text>
        <Text style={styles.bankSubHeader}>{Strings.BANK_SUB_HEADER}</Text>
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.detailsTitle}>{Strings.BANK_ACCOUNT_NUMBER}</Text>
        <FloatingTextInput
          containerStyle={styles.viewInput}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[theme.fonts.regular, styles.textInputStyle]}
          title={Strings.BANK_ACCOUNT_PLACEHOLDER}
          value={bankAccountNo}
          onChangeText={(e) => handleChange(e, setBankAccountNo)}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.detailsTitle}>{Strings.BANK_IFSC_CODE}</Text>
        <FloatingTextInput
          containerStyle={styles.viewInput}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[theme.fonts.regular, styles.textInputStyle]}
          title={Strings.IFSC_CODE}
          value={ifscCode}
          onChangeText={(e) => handleChange(e, setIfscCode)}
        />
      </View>
      <LinearGradient
        colors={isLoading ? ['#34353eaf', '#2a2a2baf'] : ['#50c9ff', '#007ab2']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={
          isWebPlatform ? styles.linearGradient : styles.linearGradientMobile
        }>
        <TouchableOpacity
          disabled={isLoading}
          onPress={() => {
            handleSubmit();
          }}
          style={styles.startButtonContainer}>
          {isLoading && (
            <ActivityIndicator
              color={colors.white}
              size={'small'}
              style={{
                marginRight: 10,
              }}
            />
          )}
          <Text
            style={isLoading ? styles.buttonTextDisabled : styles.buttonText}>
            {Strings.CONTINUE_BUTTON}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
      {showModal && bankIfscModal()}
      {showConfirmModal && (
        <ConfirmModal
          showModal={showConfirmModal}
          setShowModal={setShowConfirmModal}
          setCurrentStep={setCurrentStep}
        />
      )}
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    bankDetailsContainer: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: '40rem',
      width: isWebPlatform ? '22%' : '90%',
      flex: 1,
    },
    modalHeader: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
      width: '100%',
      marginTop: '25rem',
      marginBottom: '35rem',
    },
    headerText: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '70%',
    },
    header: {
      height: '70rem',
      width: '100%',
      marginBottom: '30rem',
    },
    clearIconContainer: {
      display: 'flex',
      alignItems: 'center',
      width: '15%',
    },
    bankDetailsHeader: {
      display: 'flex',
      marginBottom: '30rem',
      alignItems: 'center',
    },
    inputContainer: {
      marginBottom: '30rem',
    },
    linearGradient: {
      borderRadius: 6,
      marginTop: '20rem',
    },
    linearGradientModal: {
      borderRadius: 6,
      marginTop: '80rem',
      width: isWebPlatform ? '70%' : '100%',
    },
    linearGradientMobile: {
      borderRadius: 6,
      bottom: '20rem',
      position: 'absolute',
      width: '100%',
    },
    modalMobileButtons: {
      position: 'absolute',
      bottom: '20rem',
      display: 'flex',
      alignItems: 'center',
      width: '90%',
    },
    startButtonContainer: {
      borderRadius: 6,
      height: '56rem',
      width: '100%',
      opacity: 1,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    cancelButtonContainer: {
      backgroundColor: colors.bgColor4,
      borderRadius: 6,
      height: '56rem',
      width: isWebPlatform ? '70%' : '100%',
      opacity: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '10rem',
    },
    bankHeader: {
      color: colors.white,
      fontSize: '18rem',
      lineHeight: '21rem',
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
    },
    bankSubHeader: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '10rem',
      lineHeight: '30rem',
    },
    detailsTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '16rem',
      lineHeight: '21rem',
    },
    detailsTitleModal: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '16rem',
      lineHeight: '25rem',
      textAlign: 'center',
    },
    findIfsc: {
      color: colors.textColor4,
      textAlign: 'right',
      letterSpacing: 0,
      opacity: 1,
      fontSize: '14rem',
      lineHeight: '16rem',
    },
    dropdown: {
      position: 'relative',
      width: isWebPlatform ? '70%' : '90%',
    },
    dropdownList: {
      zIndex: 100,
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      height: isWebPlatform ? '360rem' : '600rem',
      backgroundColor: 'transparent',
    },
    detailsSubTextDropdown: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'left',
      fontSize: '16rem',
      lineHeight: '25rem',
    },
    detailsSubText: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'left',
      fontSize: '14rem',
      lineHeight: '25rem',
    },
    viewInput: {
      borderColor: colors.borderColor1,
      height: '65rem',
      borderWidth: 1,
      borderRadius: 6,
      marginTop: '10rem',
      justifyContent: 'center',
      paddingTop: '20rem',
      zIndex: 0,
    },
    modalViewInput: {
      borderColor: colors.borderColor1,
      height: '65rem',
      borderWidth: 1,
      borderRadius: 6,
      padding: '5rem',
      justifyContent: 'center',
      width: isWebPlatform ? '70%' : '90%',
      marginTop: '10rem',
    },
    modalInputContainer: {
      display: 'flex',
      justifyContent: 'space-between',
    },
    textInput: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '14rem',
      lineHeight: '25rem',
    },
    textInputStyle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '20rem',
      lineHeight: '24rem',
      paddingVertical: 0,
      paddingLeft: '15rem',
    },
    textInputModal: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontWeight: 'bold',
      fontSize: '16rem',
      lineHeight: '15rem',
    },
    buttonText: {
      color: colors.white,
      fontSize: '16rem',
      fontWeight: 'bold',
    },
    buttonTextDisabled: {
      color: colors.borderColor1,
      fontSize: '16rem',
      fontWeight: 'bold',
      marginRight: 15,
    },
    modal: {
      backgroundColor: colors.surface,
      width: '547rem',
      height: '561rem',
      margin: 'auto',
      borderRadius: 22,
      display: 'flex',
      alignItems: 'center',
    },
    modalMobile: {
      backgroundColor: colors.black,
      margin: 'auto',
      display: 'flex',
      flex: 1,
      alignItems: 'center',
    },
    modalBackground: {
      width: '100%',
      height: '100%',
    },
    clearIcon: {
      marginRight: '20rem',
      height: '32rem',
      width: '32rem',
    },
    branchSubText: {
      color: colors.textColor5,
      textAlign: 'left',
      letterSpacing: 0,
      opacity: 1,
      fontSize: '10rem',
      lineHeight: '15rem',
    },
    checkCircleView: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    branchDropdownHeight: {
      height: isWebPlatform ? '300rem' : '500rem',
    },
    containerStyle: {
      display: 'flex',
      alignItems: 'center',
    },
    placeholderTextstyle: {
      marginTop: isWebPlatform ? undefined : -4,
    },
  });

const mapStateToProps = (state) => {
  const user = userOperations.getUser();
  const ekycData = ekycOperations.getEkycData();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  return {
    workspaceId: user.workspaceId,
    ekycData,
    workspaceData,
  };
};

const mapDispatchToProps = {
  updateBankDetails: ekycOperations.updateBankDetails,
  getEkycDetails: ekycOperations.getEkycDetails,
};

export default connect(mapStateToProps, mapDispatchToProps)(BankDetails);
