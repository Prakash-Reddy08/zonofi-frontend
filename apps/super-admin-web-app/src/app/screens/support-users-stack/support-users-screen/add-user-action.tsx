import { Menu } from '@mui/material';
import {
  useAddSupportUserMutation,
  useCreatePrincipalWorkspaceMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  Theme,
  ThemeContext,
  colors,
  emailValidate,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { ClipBoardLine } from '@zonofi/super-admin-components';
import { capitalize } from 'lodash';

interface CreateUser {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
}

interface Props {
  getUserList: () => void;
  userType: 'support' | 'principal';
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  addUserText: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontWeight: '600',
    fontSize: 16,
    color: theme.secondary,
    border: '1px solid white',
    padding: '8px',
    cursor: 'pointer',
  },
  createUserText: {
    fontFamily: theme.fontConfig.semiBold.fontFamily,
    fontWeight: '800',
    fontSize: 16,
    color: colors.raisinBlack.secondary,
  },
  detailsInfo: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontWeight: '400',
    fontSize: 12,
    color: colors.gray.primary,
    lineHeight: '1.5em',
    height: '3em',
  },
  addUserTextFocus: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontWeight: '600',
    fontSize: 16,
    color: theme.secondary,
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: theme.secondary,
    borderRadius: '4px',
    backgroundColor: theme.blurBackground.color,
    padding: '8px',
    cursor: 'pointer',
  },
});

export const AddUserAction: React.FC<Props> = ({ getUserList, userType }) => {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);
  const [createUser, createUserResponse] = useAddSupportUserMutation();
  const [createPrincipal, createPrincipalRes] =
    useCreatePrincipalWorkspaceMutation();
  const initialUserDetails = {
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
  };
  const initialUserInputError = {
    fullName: false,
    mobileNumber: false,
    emailAdress: false,
  };
  const [userDetails, setUserDetails] =
    React.useState<CreateUser>(initialUserDetails);
  const [userInputError, setUserInputError] = React.useState(
    initialUserInputError
  );
  const [showInviteDetails, setShowInviteDetails] = React.useState(false);

  const [userInputListElement, setUserInputListElement] =
    React.useState<null | HTMLElement>(null);
  const isOpenActionPop = Boolean(userInputListElement);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setUserInputListElement(event.currentTarget);
    setShowInviteDetails(false);
  };
  const handleClose = () => {
    setUserInputListElement(null);
  };
  const onCreateUser = () => {
    const body = {
      firstName: userDetails?.fullName,
      mobile: `091${userDetails?.mobileNumber}`,
      email: userDetails?.emailAdress,
    };
    if (userType === 'support') {
      createUser({ ...body, role: 'support' });
    } else if (userType === 'principal') {
      createPrincipal(body);
    }
  };

  const inputList = [
    {
      label: 'Full Name*',
      key: 'fullName',
      validationRules: [valueRequired],
    },
    {
      label: 'Mobile Number*',
      key: 'mobileNumber',
      validationRules: [valueRequired, mobileNumberValidate],
      prefix: Strings.MOBILE_PREFIX,
      prefixStyles: {
        paddingTop: 10,
      },
      maxLength: 10,
    },
    {
      label: 'Email*',
      key: 'emailAdress',
      validationRules: [valueRequired, emailValidate],
    },
  ];
  const isUserActionDisable = React.useMemo(
    () =>
      !userInputError.emailAdress ||
      !userInputError.fullName ||
      !userInputError.mobileNumber,
    [userInputError]
  );

  const inviteDetails = React.useMemo(
    () => [
      { header: 'Login URL', text: 'https://app-qa.beta.pharmconnect.com' },
      {
        header: 'Mobile Number (Login Id)',
        text:
          userType === 'support'
            ? createUserResponse.data?.user?.mobile ?? ''
            : createPrincipalRes.data?.user?.mobile ?? '',
      },
      {
        header: 'Email Address (Login Id)',
        text:
          userType === 'support'
            ? createUserResponse.data?.user?.email ?? ''
            : createPrincipalRes.data?.user?.email ?? '',
      },
    ],
    [createUserResponse, createPrincipalRes]
  );

  const createUserContent = () => {
    return (
      <form
        style={{
          padding: '16px',
          paddingBottom: '10px',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}
      >
        <div>
          <div style={styles.createUserText}>
            {Strings.CREATE_USER.replace('X', capitalize(userType))}
          </div>
          <div style={styles.detailsInfo}>
            {Strings.USER_FORM_DETAIL.replace('X', userType)}
          </div>
        </div>
        {inputList.map((inputProps) => (
          <InputField
            {...inputProps}
            containerStyle={{ flex: 1 }}
            textStyle={{ fontSize: 14 }}
            inputHeight={50}
            errorStyles={{
              color: colors.zonoRed.color1,
            }}
            autofocus={false}
            onValidate={(isValid: boolean) =>
              setUserInputError((prev) => ({
                ...prev,
                [inputProps.key]: isValid,
              }))
            }
            onChangeText={(item: string) => {
              setUserDetails((prevState) => ({
                ...prevState,
                [inputProps.key]: item,
              }));
            }}
          />
        ))}
        <Button
          variant={isUserActionDisable ? 'plain' : 'gradient'}
          text={createUserResponse.isLoading ? 'Loading...' : 'Create'}
          onPress={onCreateUser}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={theme.disabledButton.background}
          textStyle={{
            ...theme.fontConfig.regular,
            color: isUserActionDisable
              ? theme.disabledButton.text
              : colors.white.color,
            fontSize: 16,
            textAlign: 'center',
          }}
          disabled={isUserActionDisable}
          outerStyle={{ marginTop: 10 }}
        />
      </form>
    );
  };

  const inviteDetailsContent = () => {
    return (
      <div
        style={{
          padding: '16px',
          paddingBottom: '10px',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}
      >
        <div style={styles.createUserText}>
          You have successfully created user
        </div>
        <div style={styles.detailsInfo}>
          Share the below credentials with support user to access the
          PharmConncet.
        </div>
        {inviteDetails.map((inviteDetailsProps) => (
          <ClipBoardLine {...inviteDetailsProps} />
        ))}
      </div>
    );
  };

  React.useEffect(() => {
    if (createUserResponse.isSuccess) {
      setShowInviteDetails(true);
      getUserList();
    }
    if (createUserResponse.isSuccess || createUserResponse.isError) {
      setUserInputError(initialUserInputError);
      setUserDetails(initialUserDetails);
    }
  }, [createUserResponse]);

  React.useEffect(() => {
    if (createPrincipalRes.isSuccess) {
      setShowInviteDetails(true);
      getUserList();
    }
    if (createPrincipalRes.isSuccess || createPrincipalRes.isError) {
      setUserInputError(initialUserInputError);
      setUserDetails(initialUserDetails);
    }
  }, [createPrincipalRes]);

  return (
    <div>
      <div
        style={isOpenActionPop ? styles.addUserTextFocus : styles.addUserText}
        // @ts-ignore
        onClick={handleClick}
      >
        + Add New User
      </div>
      <Menu
        id="basic-menu"
        anchorEl={userInputListElement}
        open={isOpenActionPop}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >
        {showInviteDetails ? inviteDetailsContent() : createUserContent()}
      </Menu>
    </div>
  );
};
