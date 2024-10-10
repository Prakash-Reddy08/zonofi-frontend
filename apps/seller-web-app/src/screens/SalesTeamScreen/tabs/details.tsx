import { InputText, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useDetails } from '../hooks/useDetails';
import { DualButton, MultiSelect } from '@zonofi/ui-components';
import { SalesManData } from '../hooks/useSalesManagementTabs';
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
    userMobile,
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
    updateDivision,
  } = useDetails({ salesManData });
  return (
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
          }}
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
        <InputText
          title="Email"
          name={'email'}
          value={userEmail}
          inputFieldProps={{
            disabled: !editPhnEmail,
            onChange: (e) => setUserEmail(e.target.value),
          }}
          placeholder="Email"
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
      </div>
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
          }}
          onBlur={() => {}}
          textFeildStyleProps={{ width: '400px' }}
        />
        <MultiSelect
          title="Roles"
          hideAvatar={true}
          options={userRoleOption}
          value={userRole}
          disabled={!editDetails}
          onSelectValue={(val) => setUserRole(val)}
          placeholder={'User Role'}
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
            setUserType({ id: val?.id, name: val?.name });
          }}
          placeholder={'Select User Type'}
          customInputStyle={{ minHeight: '44px' }}
        />
      </div>
      <DualButton
        primary={{
          text: editDetails ? 'Save' : 'Change',
          onClick: () =>
            editDetails ? updateUserTypeRoleAndName() : setEditDetails(true),
        }}
        secondary={
          editDetails && {
            text: 'Cancel',
            onClick: () => setEditDetails(false),
          }
        }
      />
      <MultiSelect
        title="Select Division"
        disabled={!editDivision}
        hideAvatar={true}
        options={divisionOption}
        value={selectedDivision}
        onSelectValue={(val) => setSelectedDivision(val)}
        placeholder={'Select Division'}
        customInputStyle={{ minHeight: '44px' }}
      />
      <DualButton
        primary={{
          text: editDivision ? 'Save' : 'Change',
          onClick: () =>
            editDivision ? updateDivision() : setEditDivision(true),
        }}
        secondary={
          editDivision && {
            text: 'Cancel',
            onClick: () => setEditDivision(false),
          }
        }
      />
    </div>
  );
};
