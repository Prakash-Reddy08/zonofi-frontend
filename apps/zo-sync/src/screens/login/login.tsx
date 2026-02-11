import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.scss';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { ZO_SYNC_JPGS } from '../../assets/jpg';
import {
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLazyGetWorkspaceQuery,
  dispatch,
  onAuthSuccess,
  useLazyGetErpSyncSettingsQuery,
  useAppSelector,
  getUserData,
  updateSelectedErpType,
  useGetErpColumnMappingMutation,
  useSyncWorkspaceMutation,
  useLazyGetSyncWorkspaceQuery,
} from '@zonofi/sync-store';
import _, { isEmpty } from 'lodash';
import { InputAdornment, TextField } from '@mui/material';
import TimerComponent from '../otp/timeComponent';
import { View, StyleSheet } from 'react-native';
// import { widthPercentageToDP as wp } from '@zonofi/shared';
import { ZO_SVGS } from '../../assets/svg';
import {
  i18nService,
  SupportedCurrency,
  SupportedLanguage,
  CountryCode,
} from '@zonofi/i18n';
import { formatSyncDateForPreferences } from '@zonofi/sync-components';
import {
  processSyncSettingsAndUpdatePreferences,
  getAllWorkspaceIdsFromCompanies,
} from '../helper/utils';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [attemptsError, setAttemptsError] = useState<string>('');
  const [otpStep, setOtpStep] = useState<boolean>(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(!_.isNaN(Number(value[0])));
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [post, response] = useSendOTPMutation();
  const [verifyOtp, verifyOtpResponse] = useVerifyOTPMutation();
  const [resendotp, resendOtpResponse] = useResendOTPMutation();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  const [workError, setWorkError] = useState<string>('');
  const [userPref, setUserPref] = useState({});
  const [timer, setTimer] = useState<number>(120);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const [locked, setLocked] = useState(false);
  const [show, setShow] = useState(false);
  const [resendEnabled, setResendEnabled] = useState<boolean>(false);
  const [showResendOtpButton, setShowResendOtpButton] =
    useState<boolean>(false);
  const [erpSettings] = useLazyGetErpSyncSettingsQuery();
  const userDetails = useAppSelector(getUserData);
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const [syncWorkspace] = useSyncWorkspaceMutation();
  const [getSyncWorkspace] = useLazyGetSyncWorkspaceQuery();
  const userData = useAppSelector(getUserData);
  const sellerWorkspaceId = userData.workspaceId;

  const onSubmit = async () => {
    setShow(true);
    isMobile
      ? await post({ authChannel: 'mobile', mobile: `091${value}` })
      : await post({ authChannel: 'email', email: value });

    setShowResendOtpButton(true);
    setTimer(120);
    setResendEnabled(false);
    setError(response?.data?.mobile?.message);
  };

  const fetchMasterMappings = async (workspaceId) => {
    if (!workspaceId) return false;

    try {
      const masters = [
        'CUSTOMER_MASTER',
        'PRODUCT_MASTER',
        'LEDGER_DETAILS',
        'INVOICE_INBOUND',
        'PRICE_LIST',
      ];

      const responses = await Promise.allSettled(
        masters.map((master) =>
          erpColumnMapping({
            params: { master, workspaceId },
          }).unwrap()
        )
      );

      return responses.some(
        (result) => result.status === 'fulfilled' && result.value?.isMapped
      );
    } catch (error) {
      console.error('Error fetching column mappings:', error);
      return false;
    }
  };

  const fetchBatchDetails = async (sellerWorkspaceId) => {
    try {
      erpSettings({ params: { sellerWorkspaceId } })
        ?.unwrap()
        ?.then((res) => {
          if (res) {
            dispatch(updateSelectedErpType({ option: res?.erpSystemCode }));

            setTimeout(() => {
              // @ts-ignore
              window.electron?.getPreferences()?.then((pref) => {
                if (!pref) {
                  console.error('Preferences could not be fetched');
                  return;
                }

                const updatedPref = {
                  ...pref,
                  userData: {
                    ...pref?.userData,
                    selectedErpType: res?.erpSystemCode,
                  },
                };
                // @ts-ignore
                window.electron
                  .setPreferences(updatedPref)
                  .then(() => console.log('Preferences updated successfully'))
                  .catch((err) =>
                    console.error('Failed to update preferences:', err)
                  );
              });
            }, 100);

            if (res?.erpSystemCode === 'TALLY') {
              // @ts-ignore
              window.electron
                ?.getPreferences()
                .then((preferences) => {
                  const ipAddress = preferences?.settings?.ipAddress;

                  if (isEmpty(ipAddress)) {
                    navigate('/home?screen=settings');
                  } else {
                    navigate('/home?screen=companies');
                  }
                })
                .catch((error) => {
                  console.error('Error fetching preferences:', error);
                  navigate('/home?screen=companies');
                });
            } else if (res?.erpSystemCode === 'CUSTOM') {
              fetchMasterMappings(sellerWorkspaceId)
                ?.then((result) => {
                  if (result) {
                    navigate('/home?screen=syncHistory');
                  } else {
                    navigate('/syncfile');
                  }
                })
                ?.catch((err) => {
                  console.error('Error fetching master mappings:', err);
                  navigate('/syncfile');
                });
            } else if (!res?.erpSystemCode) {
              navigate('/syncfile');
            }
          } else {
            navigate('/syncfile');
          }
        })
        ?.catch((err) => {
          console.error('Error in erpSettings API:', err);
          navigate('/syncfile');
        });
    } catch (error) {
      console.error('Error fetching batch details:', error);
      navigate('/syncfile');
    }
  };

  const handlePreferenceFile = async () => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();

      // Get all unique workspaceIds from companies array
      const workspaceIds = getAllWorkspaceIdsFromCompanies(preferences);

      const response = await getSyncWorkspace({
        body: {
          workspaceIds,
        },
      }).unwrap();

      const responseWithAny = response as any;
      const syncSettings = responseWithAny?.syncSettings;

      if (!syncSettings) {
        console.log('empty sync settings');
        return;
      }

      const { updatedPreferences } = processSyncSettingsAndUpdatePreferences(
        syncSettings,
        preferences
      );

      let finalPreferences = updatedPreferences;

      // Update startDate from syncDate if present
      if (responseWithAny?.syncDate) {
        const { formattedDate } = formatSyncDateForPreferences(
          responseWithAny.syncDate
        );
        finalPreferences = {
          ...finalPreferences,
          settings: {
            ...finalPreferences.settings,
            startDate: formattedDate,
          },
        };
      }

      if (syncSettings?.soDate) {
        const rawSalesOrderDate = syncSettings.soDate;
        finalPreferences = {
          ...finalPreferences,
          settings: {
            ...finalPreferences.settings,
            soDate: rawSalesOrderDate,
          },
        };
      }

      // @ts-ignore
      await window.electron.setPreferences(finalPreferences).catch((err) => {
        console.error('Failed to update preferences:', err);
      });

      setUserPref(finalPreferences);
    } catch (error) {
      console.error('Error fetching sync workspace data:', error);
    }
  };

  useEffect(() => {
    if (response?.data?.mobile?.message) {
      setError(response?.data?.mobile?.message);
    }
  }, [response]);

  useEffect(() => {
    if (verifyOtpResponse?.isSuccess && verifyOtpResponse?.data?.token) {
      fetchWorkspacesData();
    }
  }, [verifyOtpResponse]);

  const handleSyncWorkspace = async () => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();

      const customerStartDate = preferences?.settings?.customerStartDate;
      const voucherCustomerStartDate =
        preferences?.settings?.voucherCustomerStartDate;
      const workspaceId = preferences?.userData?.workspaceId;
      let startDate = preferences?.settings?.startDate;

      if (!startDate) {
        const localSyncDate = customerStartDate || voucherCustomerStartDate;

        if (localSyncDate) {
          startDate = localSyncDate;
        } else if (workspaceId) {
          try {
            console.log('Fetching syncDate from API...');
            // @ts-ignore
            const pref = await window.electron?.getPreferences();

            // Get all unique workspaceIds from companies array
            const workspaceIds = getAllWorkspaceIdsFromCompanies(pref);

            const syncResponse = await getSyncWorkspace({
              body: {
                workspaceIds,
              },
            }).unwrap();

            if (syncResponse?.syncDate) {
              const { formattedDate } = formatSyncDateForPreferences(
                syncResponse.syncDate
              );
              startDate = formattedDate;
              console.log('Fetched syncDate from API:', startDate);
            }
          } catch (apiError) {
            console.error('Failed to fetch syncDate from API:', apiError);
          }
        }

        if (startDate) {
          const updatedPreferences = {
            ...preferences,
            settings: {
              ...(preferences?.settings || {}),
              startDate: startDate,
            },
          };

          // @ts-ignore
          await window.electron
            .setPreferences(updatedPreferences)
            .then(() =>
              console.log('startDate saved in preferences:', startDate)
            )
            .catch((err) =>
              console.error('Failed to update startDate in preferences:', err)
            );
        }
      }

      // // If we have a startDate, sync the workspace
      if (startDate && workspaceId) {
        await syncWorkspace({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            syncDate: startDate,
          },
        }).unwrap();

        console.log('Workspace sync completed successfully');
      }
    } catch (error) {
      console.error('Error syncing workspace:', error);
    }
  };

  const fetchWorkspacesData = async () => {
    try {
      const responsed = await fetchWorkspaces();

      try {
        const ws = responsed?.data?.[0];
        if (ws) {
          await i18nService.updateConfig({
            currency: ws.defaultCurrencyCode as SupportedCurrency,
            language: ws.isoLanguageCode as SupportedLanguage,
            timezone: ws.timeZone,
            countryCode: ws.isoCountryCode as CountryCode,
          });

          // // Store spaceName and workSpaceId in preferences
          // try {
          //   // @ts-ignore
          //   const preferences = await window.electron?.getPreferences();
          //   if (preferences && ws.spaceName && ws.id) {
          //     // @ts-ignore
          //     await window.electron.setPreferences({
          //       ...preferences,
          //       userData: {
          //         ...preferences?.userData,
          //         spaceName: ws.spaceName,
          //         workSpaceId: ws.id,
          //       },
          //     });
          //   }
          // } catch (prefError) {
          //   console.error(
          //     'Error storing spaceName and workSpaceId:',
          //     prefError
          //   );
          // }
        }
      } catch (e) {
        console.warn('i18n updateConfig failed after workspace fetch', e);
      }

      if (
        responsed?.data?.[0]?.isSeller &&
        !_.isEmpty(userDetails.workspaceId)
      ) {
        fetchBatchDetails(userDetails.workspaceId);
        await handleSyncWorkspace();
      } else {
        setWorkError('User Does Not Exist');
      }
    } catch (error) {
      console.error('Error fetching workspaces:', error);
    }
  };

  // const fetchAndHandleWorkspaces = () => {
  //   console.log('Workspace data fetched');
  // };

  useEffect(() => {
    if (response?.data?.mobile?.otp != null || undefined) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [response?.data]);

  useEffect(() => {
    if (
      response?.data?.mobile?.attemptsLeft === 0 &&
      response?.data?.mobile?.timeLeft
    ) {
      setLocked(true);
    }
  }, []);

  useEffect(() => {
    if (
      response?.data?.mobile?.resendAttemptsLeft === 0 &&
      response?.data?.mobile?.timeLeft
    ) {
      setTimeLeft({
        time: response?.data?.mobile?.timeLeft,
        uom: response?.data?.mobile?.uom ?? 'minutes',
      });
    }
  }, [response?.data?.mobile?.timeLeft]);

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setOtp(e.target.value);
    setOtpError('');
  };

  const ResendOtp = async () => {
    const authChannel = isMobile ? 'mobile' : 'email';
    const payload = isMobile
      ? { mobile: `091${inputValue}` }
      : { email: inputValue };

    const resendResponse = await resendotp({
      ...payload,
      authChannel,
    })?.unwrap();

    const message = resendResponse?.message;
    const otp = resendResponse?.otp;
    const timeLeft = resendResponse?.timeLeft;
    const uom = resendResponse?.uom ?? 'minutes';

    if (message && otp) {
      setError(message);
      setAttemptsError(message);
    } else {
      setError('');
      setAttemptsError('');
    }

    if (otp) {
      setOtp(otp.toString());
      setOtpStep(true);
    } else if (timeLeft) {
      setLocked(true);
      setTimeLeft({ time: timeLeft, uom });
    } else {
      setLocked(false);
    }

    setTimer(120);
    setResendEnabled(false);
  };

  const handleVerifyAndLogin = async () => {
    if (!otp || otp.length !== 4 || isNaN(Number(otp))) {
      setOtpError('Please enter a valid 4-digit OTP.');
      return;
    }

    const payload = {
      otp: otp,
    };

    if (isMobile) {
      await verifyOtp({
        ...payload,
        authChannel: 'mobile',
        mobile: `091${inputValue}`,
      });
    } else {
      await verifyOtp({
        ...payload,
        authChannel: 'email',
        email: inputValue,
      });
    }

    if (verifyOtpResponse?.data?.message && verifyOtpResponse?.data?.timeLeft) {
      const message = verifyOtpResponse.data.message;
      const timeLeft = verifyOtpResponse.data.timeLeft;
      const attemptsLeft = verifyOtpResponse.data.attemptsLeft;
      const uom = verifyOtpResponse.data.uom ?? 'minutes';
      setTimeLeft({ time: timeLeft, uom: uom });

      if (message && attemptsLeft === 0 && timeLeft) {
        setLocked(true);
        setTimeLeft({ time: timeLeft, uom: uom });
      }
    } else if (verifyOtpResponse?.data?.alertMessage) {
      setError(verifyOtpResponse.data.alertMessage);
      setOtp('');
    }
  };

  useEffect(() => {
    if (
      verifyOtpResponse?.isSuccess &&
      verifyOtpResponse?.data?.token &&
      workspacesResponse?.data?.length
    ) {
      const workspaceCode = workspacesResponse?.data[0]?.code;
      const spaceName = workspacesResponse?.data[0]?.spaceName;
      const workSpaceId = workspacesResponse?.data[0]?.id;

      // @ts-ignore
      window.electron
        ?.getPreferences()
        ?.then((pref) => {
          const settings = pref?.settings || {
            inviteId: verifyOtpResponse.data?.inviteId,
            defaultWorkspaceId: verifyOtpResponse.data?.workspaceId,
          };
          // @ts-ignore
          return window.electron.setPreferences({
            ...pref,
            settings,
            userData: {
              ...verifyOtpResponse.data,
              defaultWorkspaceId: verifyOtpResponse.data?.workspaceId,
              code: workspaceCode,
              spaceName: spaceName,
              workSpaceId: workSpaceId,
            },
          });
        })
        .then((res) => console.log(res))
        .catch((err) => console.error('Error setting preferences:', err));
    }
  }, [verifyOtpResponse, workspacesResponse]);

  const handleChange = (e: any) => {
    const text = e.target.value;
    const isNumber = /^\d+$/.test(text);
    const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const mobileNumberRegex = /^[0-9]{10}$/;

    if (isNumber) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }

    setInputValue(text);

    const isValidEmail = isEmail.test(text);
    const isValidMobile = mobileNumberRegex.test(text);

    if (text === '') {
      setIsButtonDisabled(false);
      setLocked(false);
    } else {
      setIsButtonDisabled(!(isValidEmail || isValidMobile));
    }
    setError('');
  };

  useEffect(() => {
    setIsMobile(!_.isNaN(Number(inputValue[0])));
    setValue(inputValue);
  }, [inputValue]);

  useEffect(() => {
    if (response?.isSuccess) {
      const otp = response?.data?.mobile?.otp || response?.data?.email?.otp;
      if (otp) {
        setOtp(otp.toString());
      }
      setOtpStep(true);
    }
  }, [response]);

  useEffect(() => {
    const submitOnEnter = (event: any) => {
      if (event.key === 'Enter') {
        if (!otpStep) {
          onSubmit();
        } else {
          handleVerifyAndLogin();
        }
      }
    };
    document.addEventListener('keydown', submitOnEnter);
    return () => {
      document.removeEventListener('keydown', submitOnEnter);
    };
  }, [
    otpStep,
    workspacesResponse,
    verifyOtpResponse,
    value,
    isMobile,
    inputValue,
  ]);

  useEffect(() => {
    if (resendOtpResponse?.data?.timeLeft) {
      setTimeLeft({
        time: resendOtpResponse.data.timeLeft,
        uom: resendOtpResponse.data.uom ?? 'minutes',
      });
    }
  }, [resendOtpResponse?.data?.timeLeft]);

  useEffect(() => {
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);
      setUserPref(pref);
      if (pref?.userData?.workspaceId) {
        dispatch(onAuthSuccess(pref?.userData));
        navigate('/home');
      }
    });
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0 && !resendEnabled) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendEnabled(true);
      setOtp('');
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer, resendEnabled]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };

  const handleImageClick = () => {
    setInputValue('');
    setOtpStep(false);
    setIsButtonDisabled(true);
    setShow(false);
    setWorkError('');
    setLocked(false);
  };

  return (
    <div className="loginpage_sec">
      <div className="login_left">
        <div className="banner_sec">
          <img src={ZO_SYNC_JPGS.LoginBanner} alt="Banner" />
          <h3>Distributor Order Sets</h3>
          <p>
            ZöTok can do wonders to help your distributors to collect orders
            from retailers through Whatsapp. Retailers can stay on Whatsapp for
            ordering, invoices, payments, etc., while distributors use the ZöTok
            app.
          </p>
        </div>
      </div>
      {otpStep && (
        <span className="icon">
          <img
            src={ZO_SVGS.BackBlackArrow}
            alt="Back to login"
            onClick={handleImageClick}
            style={{ cursor: 'pointer' }}
          />
        </span>
      )}
      <div className="login_right">
        <div className="login_control">
          <div className="logo">
            <a href="/">
              <img src={ZO_SYNC_PNGS.ZotokLogo} alt="Zotok Logo" />
            </a>
          </div>
          <h2>Welcome to ZöTok!</h2>
          <div className="content">
            Transforming Conversations into Commerce! <br /> Let's get started!
          </div>

          <p className="label">
            Mobile Number / Email Id <span style={{ color: '#ff0000' }}>*</span>
          </p>
          <TextField
            placeholder=" Enter Mobile Number / Email Id"
            value={inputValue}
            prefix={'91'}
            disabled={show}
            inputProps={{
              maxLength: isMobile ? 10 : undefined,
              style: {
                fontSize: 16,
                height: '42px',
                boxSizing: 'border-box',
                padding: '10px 8px',
                color: '#000',
              },
            }}
            InputProps={{
              startAdornment: isMobile ? (
                <InputAdornment position="start">+91</InputAdornment>
              ) : null,
            }}
            onChange={handleChange}
            sx={{
              width: '100%',
              height: '42px',
              backgroundColor: 'white',
              border: '0px solid #d9d9d9',
              borderRadius: '6px',
              transition: 'border-color 0.3s ease',
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                  borderColor: '#d9d9d9',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#32a7e8',
                },
              },
              '& input': {
                fontSize: '16px',
                color: '#8c8c8c',
                boxSizing: 'border-box',
              },
            }}
          />
          {/* {error && <p className="error">{error}</p>} */}
          <div className="inputbtntext">
            {otpStep ? null : 'A 4-digit code will be sent'}
          </div>
          <div className="otpContainer">
            {otpStep && (
              <div className="otpContainer">
                <label>
                  Enter OTP<span style={{ color: '#ff0000' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter 4-digit OTP"
                  value={otp}
                  onChange={handleOtpChange}
                />
                {otpError && <p className="error">{otpError}</p>}
                {workError && <p className="error">{workError}</p>}
              </div>
            )}
            {error && <p style={styles.error}>{attemptsError}</p>}
            <View style={[styles.center, { width: 28 }]}>
              {locked && (
                <TimerComponent
                  error={error}
                  timeLeft={timeLeft.time}
                  uom={timeLeft.uom}
                  setError={setError}
                  setLocked={setLocked}
                />
              )}
            </View>

            {!locked && otpStep && (
              <div className="timer">
                {timer > 0 ? (
                  <span>Resend OTP in: {formatTime(timer)}</span>
                ) : (
                  <span>Resend OTP in 0:00</span>
                )}
                {showResendOtpButton && (
                  <button
                    className={`resendOtpButton ${
                      !resendEnabled ? 'disabled' : 'enabled'
                    }`}
                    onClick={ResendOtp}
                    disabled={!resendEnabled}
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            )}
            {otpStep && (
              <button
                onClick={handleVerifyAndLogin}
                className={otp?.length > 3 ? 'validButton' : 'InValidButton'}
                disabled={locked}
              >
                {verifyOtpResponse.isLoading
                  ? 'Verifying...'
                  : 'Verify and Login'}
              </button>
            )}
          </div>
          {!otpStep && (
            <button
              onClick={onSubmit}
              disabled={isButtonDisabled}
              className={isButtonDisabled ? 'InValidButton' : 'validButton'}
            >
              {response.isLoading ? 'Sending...' : 'Generate OTP'}
            </button>
          )}

          <div className="policy_sec">
            <p>
              <a href="#">Privacy Policy</a> and{' '}
              <a href="#">Terms & Conditions</a>
            </p>
            <p className="poweredby">
              <span>Powered by</span>
              <a href="/">
                <img width={80} src={ZO_SYNC_PNGS.ZotokLogo} alt="Zotok Logo" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  error: {
    fontSize: 14,
    color: 'red',
    textAlign: 'center',
  },
});
