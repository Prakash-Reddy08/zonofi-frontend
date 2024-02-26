import React from 'react';
import { Autocomplete, Radio, TextField } from '@mui/material';
import {
  AvatarNameStatus,
  Button,
  LoadingSpinner,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  Location,
  TeamMember,
  getPrincipalWorkspaceDetails,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useUpdateTeamMemberInviteMutation,
} from '@zonofi/seller-rtk-store';
import { ToastObj } from './TeamInviteList';
import { ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { isEmpty } from 'lodash';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface CFAProps {
  teamMember: TeamMember;
  closeDrawer: () => void;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
}

export const ZonoDigitalCFA: React.FC<CFAProps> = ({
  teamMember,
  closeDrawer,
  setToastMessage,
  setToast,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [cfaSearchList, setCfaSearchList] = React.useState<Location[]>([]);
  const [selectedCfa, setSelectedcfa] = React.useState<Location>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);
  const userId = useAppSelector(getUserData)?.id;
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();

  const saveChanges = () => {
    updateTeamMember({
      inviteId: teamMember?.id,
      teamMemberDetails: {},
      CFAIds: [selectedCfa?.id],
      workspaceId,
    });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedCfa = cfaSearchList?.find((cfa) => {
      return cfa?.id === event.target.value;
    });
    if (selectedCfa) {
      setSelectedcfa(selectedCfa);
    }
  };

  const radioButtonControlProps = (cfaId: string) => ({
    checked: selectedCfa?.id === cfaId,
    onChange: handleChange,
    value: cfaId,
    name: 'color-radio-button-demo',
    inputProps: { 'aria-label': cfaId },
    sx: {
      color: colors.gray.primary,
      '&.Mui-checked': {
        color: theme.secondary,
      },
      marginRight: '10px',
    },
  });

  const isShowUpdateAndSelectOption =
    isUserAllowedToUpdateTeamMember &&
    userId !== teamMember.userId &&
    teamMember.inviteType !== 'teamowner';

  const isDisableButton =
    !selectedCfa || selectedCfa?.id === teamMember?.cfas?.[0]?.id;

  const renderSelectedCfas = React.useMemo(() => {
    if (!selectedCfa) {
      return (
        <span
          style={{
            fontSize: 13,
            marginTop: 8,
            marginLeft: 14,
            color: 'rgb(170, 170, 170)',
            ...theme.fontConfig.regular,
          }}
        >
          No CFAs Selected
        </span>
      );
    }
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <AvatarNameStatus
          companyName={selectedCfa?.supplierName}
          onClick={() => {}}
          profilePic={''}
          textOverflowLimit={40}
          status={''}
          isHyperLink={false}
          rootStyle={{
            marginTop: 10,
            marginBottom: 10,
            display: 'flex',
            alignItems: 'center',
          }}
        />
        <span
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.status.success,
            fontSize: 14,
            display: 'flex',
          }}
        >
          <img
            src={Z_SVGS.Approval}
            style={{
              marginRight: 6,
            }}
          />
          Added
        </span>
      </div>
    );
  }, [selectedCfa]);

  React.useEffect(() => {
    setSelectedcfa(teamMember.cfas?.[0] as any);
    cfaSearchAPI({
      workspaceId: workspaceId ?? selectedPrincipal.sellerId,
      searchKey: '',
    });
  }, []);

  React.useEffect(() => {
    if (cfaSearchAPIResponse?.data?.cfas) {
      setCfaSearchList(cfaSearchAPIResponse.data.cfas);
    }
  }, [cfaSearchAPIResponse]);

  React.useEffect(() => {
    if (updateTeamMemberResponse?.isSuccess && updateTeamMemberResponse?.data) {
      setToastMessage({
        message: 'CFA assigned successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
      closeDrawer();
    } else if (updateTeamMemberResponse?.isError) {
      setToastMessage({
        //@ts-ignore
        message: updateTeamMemberResponse?.error?.data?.message,
        title: ToastType.ERROR,
      });
      setToast(true);
      closeDrawer();
    }
  }, [updateTeamMemberResponse]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        borderTop: '1px solid #00000029',
        padding: 20,
        justifyContent: 'space-between',
      }}
    >
      <div>
        {isShowUpdateAndSelectOption && (
          <Autocomplete
            disablePortal
            id={'cfa'}
            options={
              cfaSearchAPIResponse?.isFetching
                ? [{ label: '', value: '' }]
                : !isEmpty(cfaSearchList)
                ? cfaSearchList.map((cfa) => ({
                    label: cfa.supplierName,
                    value: cfa.id,
                  }))
                : [{ label: '', value: '' }]
            }
            style={{
              marginBottom: 5,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            sx={{
              '& label.Mui-focused': {
                color: theme.secondary,
              },
              '& .MuiOutlinedInput-root': {
                '&.Mui-focused fieldset': {
                  borderColor: theme.secondary,
                },
              },
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label={'Select CFA'}
                inputProps={{
                  ...params.inputProps,
                  style: { fontSize: 13 },
                }}
                InputLabelProps={{
                  ...params.InputLabelProps,
                  style: {
                    fontSize: 13,
                  },
                }}
                InputProps={{
                  ...params.InputProps,
                  sx: { borderRadius: '10px' },
                }}
              />
            )}
            renderOption={(props, option) => {
              if (cfaSearchAPIResponse?.isFetching) {
                return <LoadingSpinner size={'small'} />;
              }
              return (
                <div
                  key={props?.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 5,
                    paddingLeft: 10,
                    paddingRight: 10,
                  }}
                >
                  <AvatarNameStatus
                    companyName={option?.label}
                    onClick={() => {}}
                    profilePic={''}
                    textOverflowLimit={40}
                    status={''}
                    isHyperLink={false}
                    textStyle={{
                      fontSize: 13,
                    }}
                  />
                  <Radio {...radioButtonControlProps(option.value)} />
                </div>
              );
            }}
          />
        )}

        {renderSelectedCfas}
      </div>
      {isShowUpdateAndSelectOption && (
        <button
          onClick={() => !isDisableButton && saveChanges()}
          style={{
            padding: 20,
            width: '100%',
            border: 'transparent',
            borderRadius: 8,
            cursor: !isDisableButton ? 'pointer' : undefined,
            backgroundImage: `linear-gradient(165deg, ${(isDisableButton
              ? [colors.gray.primary, colors.gray.primary]
              : Object.values(theme.gradientButton)
            ).join(',')}`,
          }}
        >
          <span
            style={{
              color: colors.white.color,
              fontSize: 16,
              textAlign: 'center',
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Save Changes
          </span>
        </button>
      )}
    </div>
  );
};
