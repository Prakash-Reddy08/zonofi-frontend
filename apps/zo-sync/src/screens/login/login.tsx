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
  useAppSelector,
  getIsAuthenticated,
  dispatch,
  onAuthSuccess,
  updateSelectedErpType,
  getUserData,
  useLazyGetErpSyncSettingsQuery,
  getWorkspace,
} from '@zonofi/sync-store';
import _ from 'lodash';
import { InputAdornment, TextField } from '@mui/material';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [inputValue, setInputValue] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [otpStep, setOtpStep] = useState<boolean>(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(!_.isNaN(Number(value[0])));
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [post, response] = useSendOTPMutation();
  const [verifyOtp, verifyOtpResponse] = useVerifyOTPMutation();
  const [resendotp, resendOtpResponse] = useResendOTPMutation();
  const [erpSettings, resErpSettings] = useLazyGetErpSyncSettingsQuery();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  // const seller = useAppSelector(getWorkspace)?.isSeller;
  const [login, setLogin] = useState(false);
  const [workError, setWorkError] = useState<string>('');
  const [userPref, setUserPref] = useState({});
  console.log('auth', isAuthenticated);
  const userDetails = useAppSelector(getUserData);

  const onSubmit = () => {
    isMobile
      ? post({ authChannel: 'mobile', mobile: `091${value}` })
      : post({ authChannel: 'email', email: value });
  };

  // useEffect(() => {
  //   if (userDetails.workspaceId ) {
  //     fetchBatchDetails(userDetails.workspaceId);
  //   }
  // }, [userDetails]);

  const fetchBatchDetails = async (sellerWorkspaceId) => {
    try {
      const seterpSettings = await erpSettings({
        params: {
          sellerWorkspaceId,
        },
      });

      dispatch(
        updateSelectedErpType({
          option: seterpSettings?.data?.erpSystemCode,
        })
      );

      if (
        seterpSettings?.data?.erpSystemCode === 'TALLY' ||
        seterpSettings?.data?.erpSystemCode === 'CUSTOM'
      ) {
        navigate('/home?screen=settings');
      } else {
        navigate('/syncfile');
      }
    } catch (error) {
      console.error('Error fetching batch details:', error);
    }
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value);
    setError('');
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setOtp(e.target.value);
    setOtpError('');
  };

  const ResendOtp = () => {
    if (isMobile) {
      resendotp({
        mobile: `091${inputValue}`,
        authChannel: 'mobile',
      });
    } else {
      resendotp({
        email: inputValue,
        authChannel: 'email',
      });
    }
  };
  
  const handleVerifyAndLogin = () => {
    if (!otp || otp.length !== 4 || isNaN(Number(otp))) {
      setOtpError('Please enter a valid 4-digit OTP.');
      return;
    }

    const payload = {
      otp: otp,
    };

    if (isMobile) {
      verifyOtp({
        ...payload,
        authChannel: 'mobile',
        mobile: `091${inputValue}`,
      });
    } else {
      verifyOtp({
        ...payload,
        authChannel: 'email',
        email: inputValue,
      });
    }
  };

  useEffect(() => {
    if (verifyOtpResponse?.isSuccess && verifyOtpResponse?.data?.token) {
      fetchWorkspacesData();
    }
  }, [verifyOtpResponse]);
  
  const fetchWorkspacesData = async () => {
    try {
      // Fetch workspace details
      const responsed = await fetchWorkspaces();
  
      if (responsed?.data[0].isSeller && userDetails.workspaceId) {
        fetchBatchDetails(userDetails.workspaceId)
        fetchAndHandleWorkspaces();
      }
      else {
        setWorkError('User Does Not Exist');
      }
    } catch (error) {
      console.error('Error fetching workspaces:', error);
    }
  };
  
  const fetchAndHandleWorkspaces = () => {
    console.log('Workspace data fetched');
  };

  useEffect(() => {
    if (verifyOtpResponse?.isSuccess && verifyOtpResponse?.data?.token) {
      fetchWorkspaces();
      // @ts-ignore
      window.electron
        .setPreferences({
          ...userPref,
          userData: { ...verifyOtpResponse?.data },
        })
        .then((res) => console.log(res));
    }
  }, [verifyOtpResponse]);

  const mobileNumberRegex = /^[0-9]{10}$/;
  const handleChange = (e: any) => {
    const text = e.target.value;
    const isNumber = /^\d+$/.test(text);
    const isEmail = text.includes('@gmail.com');

    if (isNumber) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }

    setInputValue(text);
    setIsButtonDisabled(
      !isEmail && (!isNumber || text.length < 10 || !mobileNumberRegex)
    );
    setError('');
  };

  useEffect(() => {
    setIsMobile(!_.isNaN(Number(inputValue[0])));
    setValue(inputValue);
  }, [inputValue]);

  useEffect(() => {
    const otp =
      response?.isSuccess &&
      (response?.data?.mobile?.otp || response?.data?.email?.otp);
    if (otp) {
      setOtp(otp.toString());
      setOtpStep(true);
    }
  }, [response]);

  // useEffect(() => {
  //   if (verifyOtpResponse?.isSuccess && verifyOtpResponse?.data?.isOtpValid) {
  //     navigate('/syncfile');
  //   }
  // }, [verifyOtpResponse]);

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
            inputProps={{
              maxLength: isMobile ? 10 : undefined,
              style: {
                fontSize: 16,
                height: '42px',
                boxSizing: 'border-box',
                padding: '10px 8px',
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
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              // marginBottom:'50px',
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
          {error && <p className="error">{error}</p>}
          <div className="inputbtntext">
            <i>i</i>A 4-digit code will be sent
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

              <button
                onClick={handleVerifyAndLogin}
                className={otp?.length > 3 ? 'validButton' : 'InValidButton'}
              >
                {verifyOtpResponse.isLoading
                  ? 'Verifying...'
                  : 'Verify and Login'}
              </button>
            </div>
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
