import { InputText, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useDetails } from '../hooks/useDetails';
import { DualButton, MultiSelect, GetString } from '@zonofi/ui-components';
import { SalesManData } from '../hooks/useSalesManagementTabs';
import { isEmpty } from 'lodash';
import { Toast } from '@zonofi/seller-design-system';
import { SHARED_SVGS,Avatar } from '@zonofi/shared';

import { Z_SVGS } from '@zonofi/seller-design-system';
import Clipboard from '@react-native-clipboard/clipboard';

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
    Clipboard.setString(text);
  };
  const countryCode = '+91 ';

  return (
    <>
      <div className="detail-tab">
        <Avatar cfa={true} title={userName} size={130} />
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
              <img
                src={SHARED_SVGS.EditIcon}
                alt="Edit Icon"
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
                }}
              >
                {`${
                  countryCode?.startsWith('0')
                    ? `+${countryCode.slice(1)}`
                    : countryCode
                }`}
              </span>
            )}
            {!editPhnEmail ? (
              <span>
                <span
                  style={{
                    marginRight: 3,
                    paddingLeft: 0,
                    ...inputLabelStyle,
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
        {!isEmpty(salesManData.userType) && (
          <span>
            {editPhnEmail && (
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
            )}
          </span>
        )}
        <div style={{ border: '1px solid #EEEFF2' }} />
        <div style={{ display: 'flex', gap: 6 }}>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: '#1D1D22',
            }}
          >
            Details
          </span>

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
              <img
                src={SHARED_SVGS.EditIcon}
                alt="Edit Icon"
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
        <div className="detail-tab-role-and-types">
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
                  }}
                >
                  {userName}
                </span>
                <button
                  onClick={() => handleCopy(userName)}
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
                textFeildStyleProps={{ minWidth: '400px' }}
              />
            )}
          </div>

          <MultiSelect
            title="Roles"
            hideAvatar={true}
            options={userRoleOption}
            value={userRole}
            disabled={!editDetails}
            onSelectValue={(val) => setUserRole(val)}
            placeholder={userRole.length !== 0 ? '' : 'User Role'}
            customInputStyle={{ minHeight: '44px' }}
          />
          <div>
            <GetString
              text={'Type'}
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
                  }}
                >
                  {userType?.name}
                </span>
                <button
                  onClick={() => handleCopy(userType?.name)}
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
              <MultiSelect
                hideAvatar={true}
                singleSelect={true}
                options={typeOption}
                value={userType}
                disabled={!editDetails}
                onSelectValue={(val) => {
                  isEmpty(val)
                    ? setUserType({ id: '', name: '' })
                    : setUserType({ id: val?.id, name: val?.name });
                }}
                placeholder={userType.name !== '' ? '' : 'Select User Type'}
                customInputStyle={{ minHeight: '44px' }}
              />
            )}
          </div>
        </div>
        {!isEmpty(salesManData.userType) && (
          <span>
            {editDetails && (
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
            )}
          </span>
        )}
        {salesManData.userType === 'CFA' && (
          <div>
            <GetString
              text={'Select CFA'}
              fontColor="rgba(0, 0, 0, 0.85)"
              fontSize="12px"
              style={{ marginBottom: 4 }}
              fontStyle="semibold"
            />
            {!editDivision ? (
              <span>
                <span
                  style={{
                    marginRight: 3,
                    paddingLeft: 0,
                    ...inputLabelStyle,
                  }}
                >
                  {selectedCfa?.name}
                </span>
                <button
                  onClick={() => handleCopy(selectedCfa?.name)}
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
              <MultiSelect
                disabled={!editDivision}
                hideAvatar={true}
                options={cfaOption}
                value={selectedCfa}
                singleSelect={true}
                onSelectValue={(val) => setSelectedCfa(val)}
                placeholder={selectedCfa.name !== '' ? '' : 'Select CFA'}
                customInputStyle={{ minHeight: '44px' }}
              />
            )}
          </div>
        )}
        {salesManData.userType === 'Sales' && (
          <MultiSelect
            title="Select Division"
            disabled={!editDivision}
            hideAvatar={true}
            options={divisionOption}
            value={selectedDivision}
            onSelectValue={(val) => setSelectedDivision(val)}
            placeholder={selectedDivision.length !== 0 ? '' : 'Select Division'}
            customInputStyle={{ minHeight: '44px' }}
          />
        )}
        {(salesManData.userType === 'CFA' ||
          salesManData.userType === 'Sales') && (
          <DualButton
            primary={{
              text: editDivision ? 'Save' : 'Change',
              onClick: () =>
                editDivision ? updateCfaOrDivision() : setEditDivision(true),
            }}
            secondary={
              editDivision && {
                text: 'Cancel',
                onClick: () => setEditDivision(false),
              }
            }
          />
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
