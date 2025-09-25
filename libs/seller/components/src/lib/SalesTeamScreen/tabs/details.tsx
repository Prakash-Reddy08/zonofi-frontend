import { InputText, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useDetails } from '../hooks/useDetails';
import {
  DualButton,
  MultiSelect,
  GetString,
  ZoSelect,
} from '@zonofi/zo-components';
import { SalesManData } from '../hooks/useSalesManagementTabs';
import { isEmpty } from 'lodash';
import { Toast } from '@zonofi/seller-design-system';
import { SHARED_SVGS, Avatar } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';

interface DetailsProps {
  salesManData?: SalesManData;
}
export const Details = (props: DetailsProps) => {
  const { salesManData } = props;
  const { theme } = useContext(ThemeContext);
  const {
    divisionOption,
    userRole,
    typeOption,
    userType,
    userRoleOption,
    editDetails,
    editPhnEmail,
    userName,
    selectedDivision,
    userEmail,
    editDivision,
    cfaOption,
    userMobile,
    selectedCfa,
    toastMsg,
    setToastMsg,
    setSelectedCfa,
    setUserMobile,
    setEditDivision,
    setUserEmail,
    setSelectedDivision,
    setUserRole,
    setUserName,
    setUserType,
    setEditPhnEmail,
    setEditDetails,
    updateUserPhnEmail,
    updateUserTypeRoleAndName,
    updateCfaOrDivision,
  } = useDetails({ salesManData });
  const inputLabelStyle = {
    fontWeight: '500',
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      console.log('Copied to clipboard:', text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  const countryCode = '+91 ';

  return (
    <>
      <div className="detail-tab">
        <Avatar cfa={true} title={userName} size={120} />
        <div style={{ display: 'flex', gap: 6 }}>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: '#1D1D22',
            }}
          >
            User Login ID
          </span>

          {!editPhnEmail && (
            <span
              onClick={() => {
                if (editPhnEmail) {
                  updateUserPhnEmail();
                } else {
                  setEditPhnEmail(true);
                  setEditDetails(false);
                }
              }}
            >
              <SHARED_SVGS.EditIcon
                color="#33a7e8"
                style={{
                  height: '15px',
                  width: '15px',
                  marginTop: '4px',
                  marginRight: '7px',
                  filter:
                    'brightness(0) saturate(100%) invert(38%) sepia(0%) saturate(0%) hue-rotate(204deg) brightness(94%) contrast(90%)',
                }}
              />
            </span>
          )}
        </div>

        <div className="detail-tab-personal-details">
          <div>
            <GetString
              text={'Phone Number'}
              fontColor="rgba(0, 0, 0, 0.85)"
              fontSize="12px"
              style={{ marginBottom: 4 }}
              fontStyle="semibold"
            />

            {!editPhnEmail && (
              <span
                style={{
                  width: 'auto',
                  // textAlignVertical: 'center',
                  textAlign: 'center',
                  paddingTop: 0,
                  marginTop: -6,
                  paddingLeft: 0,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                {`${countryCode?.startsWith('0') ? `+${countryCode.slice(1)}` : countryCode}`}
              </span>
            )}
            {!editPhnEmail ? (
              <span>
                <span
                  style={{
                    marginRight: 3,
                    paddingLeft: 0,
                    ...inputLabelStyle,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  {userMobile}
                </span>
                <button
                  onClick={() => handleCopy(userMobile)}
                  style={{
                    height: 16,
                    width: 20,
                    marginTop: -6,
                    backgroundColor: 'transparent',
                    border: 'none',
                    padding: 0,
                  }}
                >
                  <img
                    src={Z_SVGS.Copy}
                    alt="copy"
                    style={{
                      height: 16,
                      width: 14,
                      marginTop: -6,
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                    }}
                  />
                </button>
              </span>
            ) : (
              <div>
                <InputText
                  name={'mobileNumber'}
                  placeholder="Phone Number"
                  value={userMobile}
                  inputFieldProps={{
                    disabled: !editPhnEmail,
                    onChange: (e) => setUserMobile(e.target.value),
                    style: inputLabelStyle,
                  }}
                  onBlur={() => {}}
                  textFeildStyleProps={{ minWidth: '400px' }}
                />
              </div>
            )}
          </div>
          <div>
            <GetString
              text={'Email Address'}
              fontColor="rgba(0, 0, 0, 0.85)"
              fontSize="12px"
              style={{ marginBottom: 4 }}
              fontStyle="semibold"
            />

            {!editPhnEmail ? (
              <span>
                <span
                  style={{
                    marginRight: 3,
                    paddingLeft: 0,
                    ...inputLabelStyle,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  {userEmail}
                </span>
                <button
                  onClick={() => handleCopy(userEmail)}
                  style={{
                    height: 20,
                    width: 20,
                    marginTop: -6,
                    backgroundColor: 'transparent',
                    border: 'none',
                    padding: 0,
                  }}
                >
                  <img
                    src={Z_SVGS.Copy}
                    alt="copy"
                    style={{
                      height: 16,
                      width: 14,
                      marginTop: -6,
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                    }}
                  />
                </button>
              </span>
            ) : (
              <InputText
                name={'email'}
                value={userEmail}
                inputFieldProps={{
                  disabled: !editPhnEmail,
                  onChange: (e) => setUserEmail(e.target.value),
                  style: inputLabelStyle,
                }}
                placeholder="Email"
                onBlur={() => {}}
                textFeildStyleProps={{ minWidth: '400px' }}
              />
            )}
          </div>
        </div>
        {!isEmpty(salesManData.userType) && editPhnEmail && (
          <span>
            <DualButton
              primary={{
                text: editPhnEmail ? 'Save' : 'Change',
                onClick: () => {
                  editPhnEmail ? updateUserPhnEmail() : setEditPhnEmail(true);
                },
              }}
              secondary={
                editPhnEmail && {
                  text: 'Cancel',
                  onClick: () => setEditPhnEmail(false),
                }
              }
            />
          </span>
        )}
        <div style={{ border: '1px solid #EEEFF2' }} />
        <div style={{ display: 'flex', gap: 6 }}>
          <GetString text="Details" fontSize="16px" />
          {!editDetails && (
            <span
              onClick={() => {
                if (editDetails) {
                  updateUserTypeRoleAndName();
                } else {
                  setEditDetails(true);
                  setEditPhnEmail(false);
                }
              }}
            >
              <SHARED_SVGS.EditIcon
                color="#33a7e8"
                style={{
                  height: '15px',
                  width: '15px',
                  marginTop: '4px',
                  marginRight: '7px',
                  filter:
                    'brightness(0) saturate(100%) invert(38%) sepia(0%) saturate(0%) hue-rotate(204deg) brightness(94%) contrast(90%)', // Equivalent to tintColor in React Native
                }}
              />
            </span>
          )}
        </div>
        <div className="detail-tab-role">
          <div>
            <GetString
              text={'Full Name'}
              fontColor="rgba(0, 0, 0, 0.85)"
              fontSize="12px"
              style={{ marginBottom: 4 }}
              fontStyle="semibold"
            />
            {!editDetails ? (
              <span>
                <span
                  style={{
                    marginRight: 3,
                    paddingLeft: 0,
                    ...inputLabelStyle,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  {userName}
                </span>
              </span>
            ) : (
              <InputText
                name={'fullName'}
                value={userName}
                placeholder="Provide Full Name"
                inputFieldProps={{
                  onChange: (e) => {
                    setUserName(e.target.value);
                  },
                  disabled: !editDetails,
                  style: inputLabelStyle,
                }}
                onBlur={() => {}}
                textFeildStyleProps={{ minWidth: '400px', maxWidth: '400px' }}
              />
            )}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <div>
              <GetString
                text={'Role'}
                fontColor="rgba(0, 0, 0, 0.85)"
                fontSize="12px"
                style={{ marginBottom: 4 }}
                fontStyle="semibold"
              />

              <MultiSelect
                hideAvatar={true}
                options={userRoleOption}
                value={userRole}
                disabled={!editDetails}
                onSelectValue={(val) => setUserRole(val)}
                placeholder={userRole.length !== 0 ? '' : 'User Role'}
                customInputStyle={{
                  minHeight: '44px',
                  ...(!editDetails && { border: 'none' }),
                }}
              />
            </div>
            {!isEmpty(salesManData.userType) && (
              <div>
                {!editDetails && (
                  <GetString
                    text={'Type'}
                    fontColor="rgba(0, 0, 0, 0.85)"
                    fontSize="12px"
                    style={{ marginBottom: 12 }}
                    fontStyle="semibold"
                  />
                )}

                {!editDetails ? (
                  <span>
                    <span
                      style={{
                        marginRight: 3,
                        paddingLeft: 0,
                        ...inputLabelStyle,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      {userType}
                    </span>
                  </span>
                ) : (
                  <ZoSelect
                    title="Type"
                    options={typeOption?.map((x) => ({
                      label: x?.label,
                      value: x?.value,
                    }))}
                    required={true}
                    value={userType}
                    onSelectValue={(value) => {
                      setUserType(value);
                    }}
                    placeholder={'Select'}
                    disabled={!editDetails}
                  />
                )}
              </div>
            )}
          </div>
        </div>
        {!isEmpty(salesManData.userType) && editDetails && (
          <span>
            <DualButton
              primary={{
                text: editDetails ? 'Save' : 'Change',
                onClick: () =>
                  editDetails
                    ? updateUserTypeRoleAndName()
                    : setEditDetails(true),
              }}
              secondary={
                editDetails && {
                  text: 'Cancel',
                  onClick: () => setEditDetails(false),
                }
              }
            />
          </span>
        )}
        {!isEmpty(salesManData.userType) &&
          userType !== 'Member' &&
          salesManData.userType === 'CFA' && (
            <div>
              <div style={{ display: 'flex', gap: 4 }}>
                <GetString
                  text={
                    salesManData.userType === 'CFA'
                      ? 'Select Cfa'
                      : 'Select Division'
                  }
                  fontSize="16px"
                />
                {!editDivision && (
                  <span
                    onClick={() => {
                      if (editDivision) {
                        editDivision
                          ? updateCfaOrDivision()
                          : setEditDivision(true);
                      } else {
                        setEditPhnEmail(false);
                        setEditDetails(false);
                        setEditDivision(true);
                      }
                    }}
                  >
                    <SHARED_SVGS.EditIcon
                      color="#33a7e8"
                      style={{
                        height: '15px',
                        width: '15px',
                        marginTop: '4px',
                        marginRight: '7px',
                        filter:
                          'brightness(0) saturate(100%) invert(38%) sepia(0%) saturate(0%) hue-rotate(204deg) brightness(94%) contrast(90%)',
                      }}
                    />
                  </span>
                )}
              </div>
              {salesManData?.userType === 'CFA' && (
                <MultiSelect
                  disabled={!editDivision}
                  hideAvatar={true}
                  options={cfaOption}
                  value={selectedCfa}
                  singleSelect={true}
                  onSelectValue={(val) => setSelectedCfa(val)}
                  placeholder={selectedCfa.name !== '' ? '' : 'Select CFA'}
                  customInputStyle={{
                    minHeight: '44px',
                    ...(!editDivision && {
                      border: 'none',
                      width: '100%',
                      marginTop: -1,
                    }),
                  }}
                />
              )}
              {/* {salesManData?.userType === 'Sales' && (
                <MultiSelect
                  disabled={!editDivision}
                  hideAvatar={true}
                  options={divisionOption}
                  value={selectedDivision}
                  onSelectValue={(val) => setSelectedDivision(val)}
                  placeholder={
                    selectedDivision.length !== 0 ? '' : 'Select Division'
                  }
                  customInputStyle={{
                    minHeight: '44px',
                    ...(!editDivision && { border: 'none', width: '100%' }),
                  }}
                />
              )} */}
            </div>
          )}
        {(salesManData.userType === 'CFA' ||
          salesManData.userType === 'Sales') &&
          editDivision && (
            <span>
              <DualButton
                primary={{
                  text: editDivision ? 'Save' : 'Change',
                  onClick: () =>
                    editDivision
                      ? updateCfaOrDivision()
                      : setEditDivision(true),
                }}
                secondary={
                  editDivision && {
                    text: 'Cancel',
                    fontColor: 'black',
                    onClick: () => setEditDivision(false),
                  }
                }
              />
            </span>
          )}
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </>
  );
};
