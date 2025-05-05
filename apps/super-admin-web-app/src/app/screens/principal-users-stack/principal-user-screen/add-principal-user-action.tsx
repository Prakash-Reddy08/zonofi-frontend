import {
  Address,
  useCreatePrincipalWorkspaceMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  Theme,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useRef } from 'react';
import { ClipBoardLine } from '@zonofi/super-admin-components';
import Popup from 'reactjs-popup';
import {
  emailValidate,
  getConfigValue,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/common';
import { ZoButton } from '@zonofi/zo-components';

interface CreateUser {
  fullName: string;
  mobile: string;
  email: string;
  companyName: string;
  companyEmail: string;
  gstin: string;
  code: string;
}

interface User {
  fullName: string;
  mobile: string;
  email: string;
}
interface Company {
  companyName: string;
  companyEmail: string;
  code: string;
  gstin: string;
}
interface Props {
  getUserList: () => void;
  openAddPrincipalModal?: () => void;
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
  buttonStyles: {
    backgroundColor: 'transparent',
    border: 'none',
    background: `linear-gradient(to right, ${
      Object.values(theme.gradientButton)[0]
    }, ${Object.values(theme.gradientButton)[1]})`,
    cursor: 'pointer',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    height: 36,
    width: 135,
    marginRight: 20,
  },
  modalContainer: {
    boxShadow: '0px 3px 6px #00000029',
    borderWidth: 1,
    borderStyle: 'solid',
    width: 460,
    borderRadius: 8,
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: theme?.menu?.background,
    borderColor: '#DFE0E0',
    minHeight: 473,
    height: 'auto',
  },
  headingTextStyles: {
    fontSize: 16,
    color: theme.text.primary,
    fontFamily: theme.fontConfig.semiBold.fontFamily,
    marginTop: 16,
    marginBottom: 6,
  },
});

export const AddPrincipalUserAction: React.FC<Props> = ({
  getUserList,
  openAddPrincipalModal,
}) => {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);
  const [createPrincipal, createPrincipalRes] =
    useCreatePrincipalWorkspaceMutation();
  const [longitude, setLongitude] = React.useState<number>();
  const [latitude, setLatitude] = React.useState<number>();
  const [address, setAddress] = React.useState<Address>();
  const [personalInfo, setPersonalInfo] = React.useState<User>();
  const [companyInfo, setCompanyInfo] = React.useState<Company>();
  const popupRef = useRef() as any;

  const initialUserDetails = {
    fullName: '',
    mobile: '',
    email: '',
    companyName: '',
    companyEmail: '',
    gstin: '',
    code: '',
  };

  const initialUserInputError = {
    fullName: false,
    mobile: false,
    email: false,
    companyName: false,
    companyEmail: false,
    gstin: false,
    code: false,
  };

  const [userDetails, setUserDetails] =
    React.useState<CreateUser>(initialUserDetails);
  const [userInputError, setUserInputError] = React.useState(
    initialUserInputError
  );
  const [showInviteDetails, setShowInviteDetails] = React.useState(false);
  const appUrl = getConfigValue('LOGIN');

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
    const body: any = {
      firstName: userDetails?.fullName,
      lastName: '',
      mobile: `091${userDetails?.mobile}`,
      email: userDetails?.email,
      workspaceDetails: {
        companyName: userDetails?.companyName,
        spaceName: userDetails?.companyName,
        companyEmail: userDetails?.companyEmail
          ? userDetails?.companyEmail
          : userDetails.email,
        code: userDetails?.code,
        isSeller: true,
      },
    };

    if (latitude && longitude) {
      body.workspaceDetails.location = [String(latitude), String(longitude)];
    }

    if (userDetails.gstin) {
      body.workspaceDetails.gstin = userDetails.gstin;
    }

    createPrincipal(body);
  };

  const inputList = [
    {
      label: 'Full Name*',
      key: 'fullName',
      validationRules: [valueRequired],
    },
    {
      label: 'Mobile Number*',
      key: 'mobile',
      validationRules: [valueRequired, mobileNumberValidate],
      prefix: Strings.MOBILE_PREFIX,
      prefixStyles: {
        paddingTop: 10,
      },
      maxLength: 10,
    },
    {
      label: 'Email* ',
      key: 'email',
      validationRules: [valueRequired, emailValidate],
    },
    {
      label: 'Company Name* ',
      key: 'companyName',
      validationRules: [valueRequired],
    },
    {
      label: 'Company Code* ',
      key: 'code',
      validationRules: [valueRequired],
    },
    {
      label: 'Company Email',
      key: 'companyEmail',
      validationRules: [emailValidate],
    },
    {
      label: 'GST Number*  ',
      key: 'gstin',
      validationRules: [valueRequired],
    },
  ];

  const getInputWidth = (key) => {
    switch (key) {
      case 'fullName':
      case 'mobile':
      case 'companyName':
      case 'code':
      case 'gstin':
        return 225;
      case 'companyEmail':
      case 'email':
        return '100%';
      default:
        return 198;
    }
  };
  const getInputMargin = (key) => {
    switch (key) {
      case 'fullName':
      case 'companyName':
      case 'gstin':
        return 10;
      case 'companyEmail':
      case 'email':
        return '100%';
      default:
        return 0;
    }
  };

  const isUserActionDisable = React.useMemo(
    () =>
      !userInputError.email ||
      !userInputError.fullName ||
      !userInputError.mobile ||
      !userInputError.companyName ||
      !userInputError.code ||
      !userInputError.gstin,
    [userInputError]
  );

  const inviteDetails = React.useMemo(
    () => [
      { header: 'Login URL', text: appUrl },
      {
        header: 'Mobile Number (Login Id)',
        text: createPrincipalRes?.data?.mobile?.slice(3) ?? '',
      },
      {
        header: 'Email Address (Login Id)',
        text: createPrincipalRes?.data?.businessDetails?.companyEmail ?? '',
      },
    ],
    [createPrincipalRes]
  );

  const createUserContent = () => {
    return (
      <form style={styles.modalContainer}>
        <div style={styles.createUserText}>
          {Strings.CREATE_USER.replace('X', 'Principal')}
        </div>
        <div style={styles.detailsInfo}>
          {Strings.USER_FORM_DETAIL.replace('X', 'principal')}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {inputList.map((inputProps) => (
            <>
              {inputProps?.key === 'companyName' && (
                <div style={{ width: '100%' }}>
                  <p style={styles.headingTextStyles}>Firm Details</p>
                </div>
              )}

              <InputField
                {...inputProps}
                containerStyle={{
                  width: getInputWidth(inputProps?.key),
                  marginRight: getInputMargin(inputProps?.key),
                }}
                textStyle={{
                  fontSize: 14,
                  fontFamily: theme?.fontConfig?.regular?.fontFamily,
                }}
                inputHeight={45}
                width={getInputWidth(inputProps?.key)}
                errorStyles={{
                  color: colors.redLinearGradient.firstColor,
                  marginTop: -5,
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
            </>
          ))}
        </div>

        <Button
          variant={isUserActionDisable ? 'plain' : 'gradient'}
          text={createPrincipalRes.isLoading ? 'Loading...' : 'Create'}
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

  const inviteDetailsContent = React.useCallback(() => {
    return (
      <div style={{ ...styles.modalContainer, height: 330 }}>
        <div style={styles.createUserText}>
          You have successfully created user
        </div>
        <div style={styles.detailsInfo}>
          Share the below credentials with support user to access the Zono
          Digital.
        </div>
        {inviteDetails.map((inviteDetailsProps) => (
          <ClipBoardLine {...inviteDetailsProps} />
        ))}
      </div>
    );
  }, [inviteDetails]);

  React.useEffect(() => {
    if (createPrincipalRes.isSuccess) {
      getUserList();
      setShowInviteDetails(true);
      console.log('create principal user ', createPrincipalRes.data);
    }
    if (createPrincipalRes.isSuccess) {
      setUserInputError(initialUserInputError);
      setUserDetails(initialUserDetails);
    }
  }, [createPrincipalRes]);

  React.useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLatitude(position.coords.latitude);
      setLongitude(position.coords.longitude);
    });
  }, []);

  React.useEffect(() => {
    if (!isOpenActionPop) {
      setUserDetails(initialUserDetails);
      setUserInputError(initialUserInputError);
    }
  }, [isOpenActionPop]);

  return (
    <div>
      {/* <Popup
        ref={popupRef}
        trigger={
          <ZoButton style={styles.buttonStyles} onClick={(e) => handleClick(e)}>
            <text
              style={{
                color: '#fff',
                letterSpacing: 0,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              + Add New Principal
            </text>
          </ZoButton>
        }
        open={isOpenActionPop}
        // onOpen={() => {

        // }}
        on={['click']}
        onClose={() => {
          handleClose();
        }}
        closeOnDocumentClick={true}
        position={['bottom right', 'bottom left', 'top center']}
        contentStyle={{ zIndex: 420000 }}
      >
        {showInviteDetails ? inviteDetailsContent() : createUserContent()}
      </Popup> */}
      <ZoButton
        label={'Add New Principal'}
        variant="primary"
        onClick={() => openAddPrincipalModal?.()}
        style={{
          width: 'max-content',
        }}
      />
    </div>
  );
};
