import { InputText, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useDetails } from '../hooks/useDetails';
import { DualButton, MultiSelect } from '@zonofi/ui-components';
import { SalesManData } from '../hooks/useSalesManagementTabs';
import { isEmpty } from 'lodash';
import { Toast } from '@zonofi/seller-design-system';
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
  return (
    <>
      <div className="detail-tab">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: '#1D1D22',
          }}
        >
          Team Member Details
        </span>
        <div className="detail-tab-personal-details">
          <InputText
            title="Phone Number"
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
          <InputText
            title="Email"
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
        </div>
        {!isEmpty(salesManData.userType) && (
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
        <div style={{ border: '1px solid #EEEFF2' }} />
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: '#1D1D22',
          }}
        >
          Details
        </span>
        <div className="detail-tab-role-and-types">
          <InputText
            title="Full Name"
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
          <MultiSelect
            title="Type"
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
        </div>
        {!isEmpty(salesManData.userType) && (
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
        {salesManData.userType === 'CFA' && (
          <MultiSelect
            title="Select CFA"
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
