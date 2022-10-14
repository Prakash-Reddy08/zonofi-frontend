import React, { useState, useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SVGS } from '../../Assets';
import { ShareOptions } from '../helpers';
import { STRINGS } from '../strings';
import { BlurView } from '../../BlurView';
import ProvideContactModal from '../ProvideContactModal';
import _ from 'lodash';

const ShareModal = ({
  showShareModal,
  setShowShareModal,
  customerDetails,
  setCommunicationType,
  communicationType,
  getCommunicationMessageData,
  handleShareClick,
  isShare,
  subjectText,
  bodyText,
  setSubjectText,
  setBodyText,
  isLoading,
  setIsLoading,
  getInviteLink,
  editedSubject,
  setEditedSubject,
  editedBody,
  setEditedBody,
  setShowAddNumberModal,
  getCustomerDetails
}) => {
  const [link, setLink] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');
  const [activeTab, setActiveTab] = useState(STRINGS.MAIL);
  const [mobileNumber, setMobileNumber] = useState('');

  useEffect(() => {
    const getLink = async () => {
      const response = await getInviteLink({
        workspaceId: customerDetails.workspaceId,
        inviteId: customerDetails.inviteId,
      });
      setLink(response);
    };
    const getCustomer = async () => {
      const response = await getCustomerDetails(
        customerDetails.inviteId,
        customerDetails.workspaceId,
      );
      response?.records && setMobileNumber(response?.records[0]?.phone)
     
    };
    getLink();
    getCustomer();
  }, []);

  useEffect(() => {
    setEditedSubject(subjectText);
    setEditedBody(bodyText);
  }, [subjectText, bodyText]);

  useEffect(() => {
    activeTab === STRINGS.WHATSAPP &&
      setWhatsappLink(
        `https://api.whatsapp.com/send?text= ${subjectText}${bodyText}`
      );
  }, [subjectText, bodyText]);

  useEffect(() => {
    getCommunicationMessageData();
  }, [communicationType]);

  const handleTabChange = (tab, type) => {
    setActiveTab(tab);
    if (!(tab === STRINGS.OTHER) && communicationType !== type) {
      setIsLoading((loaders) => ({
        ...loaders,
        message: true,
      }));

      setCommunicationType(type);
    }
  };

  const handleWhatsappShare = () => {
    window.open(whatsappLink, '_blank');
  };

  const handleSmsShare = () => {
    if (!_.isNull(mobileNumber)) {
      handleShareClick(editedSubject, editedBody);
    } else {
      setShowShareModal(false);
      setShowAddNumberModal(true);
    }
  };

  const tabs = (tab, lable, icon, type) => {
    return (
      <TouchableOpacity
        onPress={() => handleTabChange(tab, type)}
        style={tab === activeTab ? styles.activeTabStyle : styles.tabStyle}
      >
        <Text
          style={
            tab === activeTab ? styles.activeTabTextStyle : styles.tabTextStyle
          }
        >
          {lable}
        </Text>
        {!(tab === STRINGS.OTHER) && (
          <View style={styles.iconStyle}>
            <img src={icon} />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderShareButton = () => {
    return (
      <LinearGradient
        colors={['#50C9FF', '#007AB2']}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={styles.modalButton}
      >
        <TouchableOpacity
          onPress={() => {
            activeTab === STRINGS.WHATSAPP
              ? handleWhatsappShare()
              : activeTab === STRINGS.SMS
              ? handleSmsShare()
              : handleShareClick(editedSubject, editedBody);
          }}
          style={styles.button}
        >
          <Text style={styles.shareButtonText}>Share</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  };

  const handleEditSubject = () => {
    if (activeTab === STRINGS.MAIL) {
      setEditedSubject(document.getElementById('editedSubject').innerHTML);
    }
  };
  const handleEditBody = () => {
    if (activeTab === STRINGS.MAIL) {
      setEditedBody(document.getElementById('editedText').innerHTML);
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={showShareModal}
      onRequestClose={() => {
        setShowShareModal(false);
      }}
    >
      <BlurView />
      <View style={styles.modalBackground}>
        <View style={styles.modalShareLink}>
          <View style={styles.modalTitle}>
            <Text style={styles.modalTitleText}>
              {isShare ? STRINGS.SHARE_HEADER : STRINGS.REMINDER_HEADER}
            </Text>
            <Pressable
              style={styles.clearIcon}
              onPress={() => {
                setCommunicationType('EMAIL');
                setShowShareModal(false);
              }}
            >
              <img src={SVGS.CloseIconSVG} />
            </Pressable>
          </View>
          <Text style={styles.modalSubTitleText}>
            {isShare ? STRINGS.SHARE_SUB_HEADER : STRINGS.REMINDER_SUB_HEADER}{' '}
            {customerDetails.name} Company
          </Text>
          <View style={styles.textAreaContainer}>
            <View style={styles.tabsContainer}>
              {ShareOptions.map((option) =>
                tabs(option.tab, option.lable, option.icon, option.type)
              )}
            </View>
            {isLoading ? (
              <View style={styles.loadingStatus}>
                <ActivityIndicator
                  color={Colors.zonoDarkGrey}
                  size={'small'}
                  style={styles.activityIndicator}
                />
              </View>
            ) : !(activeTab === STRINGS.OTHER) ? (
              <ScrollView
                showsHorizontalScrollIndicator={false}
                keyboardShouldPersistTaps="always"
                nestedScrollEnabled={true}
                style={styles.messageContainer}
              >
                <Text style={styles.message}>Message</Text>
                {!(activeTab === STRINGS.SMS) ? (
                  activeTab === STRINGS.MAIL ? (
                    <>
                      <div
                        id="editedSubject"
                        dangerouslySetInnerHTML={{ __html: subjectText }}
                        contentEditable
                        onInput={handleEditSubject}
                        style={{
                          color: '#FFFFFF',
                          font: 'normal normal normal 12px/18px Fira Sans',
                          outlineStyle: 'none',
                        }}
                      />
                      <div
                        id="editedText"
                        dangerouslySetInnerHTML={{ __html: bodyText }}
                        contentEditable
                        onInput={handleEditBody}
                        style={{
                          color: '#FFFFFF',
                          font: 'normal normal normal 12px/18px Fira Sans',
                          outlineStyle: 'none',
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <TextInput
                        value={subjectText}
                        style={styles.subject}
                        onChangeText={(e) => {
                          setSubjectText(e);
                          setEditedSubject(e);
                        }}
                      />
                      <TextInput
                        multiline={true}
                        value={bodyText}
                        style={styles.whatsappContent}
                        onChangeText={(e) => {
                          setBodyText(e);
                          setEditedBody(e);
                        }}
                      />
                    </>
                  )
                ) : (
                  <>
                    <Text style={styles.subject}>{subjectText}</Text>
                    <Text style={styles.body}>{bodyText}</Text>
                  </>
                )}
              </ScrollView>
            ) : (
              <View style={styles.searchInputContainer}>
                <View style={styles.searchInput}>
                  <TextInput
                    editable={false}
                    value={link}
                    style={styles.linkStyle}
                  />
                </View>
                <View style={styles.copyLinkView}>
                  <TouchableOpacity
                    onPress={() => navigator.clipboard.writeText(link)}
                  >
                    <img src={SVGS.CopyLink} />
                  </TouchableOpacity>
                  <Text style={styles.copyText}>Copy Link</Text>
                </View>
              </View>
            )}
          </View>
          {!(activeTab === STRINGS.OTHER) && (
            <View style={styles.modalButtonsContainer}>
              {renderShareButton()}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  modalShareLink: {
    width: '680rem',
    maxHeight: '420rem',
    borderRadius: 22,
    backgroundColor: '#21222b',
  },
  modalTitle: {
    flexDirection: 'row',
    marginTop: '25rem',
    justifyContent: 'center',
  },
  modalTitleText: {
    fontSize: '20rem',
    lineHeight: '30rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
    width: '90%',
    textAlign: 'center',
    paddingLeft: '50rem',
  },
  modalSubTitleText: {
    fontSize: '14rem',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    color: '#FFFFFF',
    opacity: 1,
    alignSelf: 'center',
    marginTop: '10rem',
  },
  searchInputContainer: {
    alignItems: 'center',
    marginTop: '10rem',
    marginBottom: '45rem',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  searchInput: {
    height: '65rem',
    width: '250rem',
    backgroundColor: '#21222B',
    display: 'flex',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#34353E',
  },
  linkStyle: {
    fontSize: '16rem',
    color: '#4BC4FA',
    lineHeight: '25rem',
    textAlign: 'center',
  },
  whatsappContent: {
    fontSize: '13rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    lineHeight: '18rem',
    height: '150rem',
    maxHeight: '250rem',
    outlineStyle: 'none',
  },
  textAreaContainer: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  messageContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '176rem',
    width: '575rem',
    padding: '10rem',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#34353E',
  },
  textArea: {
    height: '180rem',
    width: '575rem',
    backgroundColor: '#21222B',
  },
  tabsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '575rem',
    marginBottom: '15rem',
    marginTop: '20rem',
  },
  modalButtonsContainer: {
    alignItems: 'center',
    marginTop: '20rem',
    marginBottom: '20rem',
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  modalButton: {
    borderRadius: 6,
  },
  button: {
    width: '355rem',
    justifyContent: 'center',
    height: '56rem',
    alignItems: 'center',
  },
  iconStyle: {
    height: '12rem',
    width: '14rem',
    marginLeft: '5rem',
  },
  shareButtonText: {
    fontSize: '16rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
    alignSelf: 'center',
  },
  modalBackground: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    //paddingBottom: 20,
  },
  clearIcon: {
    height: '30rem',
    width: '30rem',
    borderRadius: 15,
    marginRight: '20rem',
  },
  numberContainer: {
    flexDirection: 'row',
    marginTop: '20rem',
    justifyContent: 'center',
  },
  phoneNumber: {
    color: '#4BC4FA',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
  },
  shareSms: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
  },
  copyLinkView: {
    marginLeft: '18rem',
    height: '56rem',
    width: '45rem',
  },
  copyText: {
    color: '#A1A3B4',
    fontSize: '10rem',
    letterSpacing: 0,
    textAlign: 'left',
    lineHeight: '12rem',
    marginTop: '3rem',
    marginBottom: '3rem',
    fontFamily: 'Fira Sans',
  },
  tabStyle: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTabStyle: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: '#007AB2',
  },
  tabTextStyle: {
    color: '#FFFFFF',
    fontFamily: 'Fira Sans',
    fontSize: '14rem',
    lineHeight: '17rem',
  },
  activeTabTextStyle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
    fontSize: '14rem',
    lineHeight: '17rem',
  },
  message: {
    fontSize: '14rem',
    lineHeight: '17rem',
    color: '#9295A5',
    fontFamily: 'Fira Sans',
    textAlign: 'left',
    marginBottom: '5rem',
  },
  subject: {
    fontSize: '13rem',
    lineHeight: '18rem',
    color: '#FFFFFF',
    fontFamily: 'Fira Sans',
    textAlign: 'left',
    marginBottom: '10rem',
  },
  body: {
    fontSize: '13rem',
    lineHeight: '18rem',
    color: '#FFFFFF',
    fontFamily: 'Fira Sans',
    textAlign: 'left',
  },
  activityIndicator: {
    height: 50,
    alignSelf: 'center',
  },
});

export default ShareModal;
