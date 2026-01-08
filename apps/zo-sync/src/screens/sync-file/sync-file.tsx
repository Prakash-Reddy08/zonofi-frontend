import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './sync-file.scss';
import { ZO_SYNC_PNGS } from '../../assets/png';
import {
  dispatch,
  getSelectedErpType,
  logOut,
  updateSelectedErpType,
  useAppSelector,
  useGetErpColumnMappingMutation,
  getUserData,
} from '@zonofi/sync-store';
import { ZO_SVGS } from '../../assets/svg';

export const Syncfiles: React.FC = () => {
  const selectedOption = useAppSelector(getSelectedErpType);
  const navigate = useNavigate();
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const userDetails = useAppSelector(getUserData);

  const setSelectedOption = (newVal: string) => {
    dispatch(
      updateSelectedErpType({
        option: newVal,
      })
    );
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      // @ts-ignore
      window.electron.setPreferences({
        ...pref,
        userData: {
          ...pref?.userData,
          selectedErpType: newVal,
        },
      });
    });
  };

  useEffect(() => {
    const storedOption = localStorage.getItem('selectedOption');
    if (storedOption) {
      setSelectedOption(storedOption);
    }
  }, []);

  const handleNavigate = async () => {
    localStorage.setItem('selectedOption', selectedOption);

    if (selectedOption === 'TALLY') {
      navigate(`/home?screen=companies`);
    } else if (selectedOption === 'CUSTOM') {
      const masters = [
        'CUSTOMER_MASTER',
        'PRODUCT_MASTER',
        'LEDGER_DETAILS',
        'INVOICE_INBOUND',
        'PRICE_LIST',
        'CFA_MASTER',
        'DIVISION_MASTER',
        'TRIALBALANCE_MASTER',
        'ORDER_INBOUND',
        'DISPATCH_INBOUND',
      ];

      try {
        const responses = await Promise.allSettled(
          masters.map((master) =>
            erpColumnMapping({
              params: { master, workspaceId: userDetails.workspaceId },
            }).unwrap()
          )
        );

        const hasMappings = responses.some(
          (result) => result.status === 'fulfilled' && result.value?.isMapped
        );

        if (hasMappings) {
          navigate(`/home?screen=syncHistory`);
        } else {
          navigate('/CustomInstruction');
        }
      } catch (error) {
        console.error('Error fetching column mappings:', error);
        navigate('/CustomInstruction');
      }
    } else {
      navigate(`/home?screen=syncHistory`);
    }
  };

  const onLogout = () => {
    dispatch(logOut());
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);
      // @ts-ignore
      window.electron
        .setPreferences({
          ...pref,
          userData: undefined,
        })
        .then((res) => {
          console.log('Preferences updated on logout:', res);
          navigate('/');
        })
        .catch((err) => {
          console.error('Error updating preferences on logout:', err);
        });
    });
  };

  return (
    <div className="syncfiles">
      <div className="sync_heading_sec">
        {/* <span className="icon">
          <img
            src={ZO_SVGS.BackBlackArrow}
            alt="Back"
            onClick={onLogout}
            style={{ cursor: 'pointer' }}
          />
        </span> */}
        <h2>How do you want to Sync files?</h2>
        <p>
          Choose your preferred method to set up file synchronization for
          seamless operations.
        </p>
      </div>
      <div className="sync_body_sec">
        <div className="sync_lst">
          <div
            className={`section ${
              selectedOption === 'CUSTOM' ? 'selected' : ''
            }`}
            onClick={() => setSelectedOption('CUSTOM')}
          >
            {selectedOption === 'CUSTOM' && (
              <input type="checkbox" checked readOnly />
            )}
            <p>
              <img src={ZO_SYNC_PNGS.FolderLogo} alt="Folder" />
            </p>
            <h3>Custom Setup</h3>
            <p>Sync files from a local folder path of your choice.</p>
          </div>

          <div
            className={`section ${
              selectedOption === 'TALLY' ? 'selected' : ''
            }`}
            onClick={() => setSelectedOption('TALLY')}
          >
            {selectedOption === 'TALLY' && (
              <input type="checkbox" checked readOnly />
            )}
            <p>
              <img src={ZO_SYNC_PNGS.TallyLogo} alt="Tally" />
            </p>
            <h3>Tally Sync Setup</h3>
            <p>Connect to Tally software using IP and port settings.</p>
          </div>
        </div>

        <button onClick={handleNavigate}>Next</button>
      </div>
    </div>
  );
};
