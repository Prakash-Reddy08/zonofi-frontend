import React, { useContext, useEffect, useState } from 'react';
import './list.scss';
import { Button, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  getCfaCustomerIds,
  getPriceListFormData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface BottomViewProps {
  onContinue: () => void;
  page: number;
  bottomData: number;
}

/**
 * Bottom view of the price list module
 */
export const BottomView = (props: BottomViewProps) => {
  const { onContinue, page, bottomData } = props;
  const [disableButton, setDisableButton] = useState(false);
  const [showUploadFile, setShowUploadFile] = useState(false);
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const cfaAndCustomerIds = useAppSelector(getCfaCustomerIds);
  const { cfaIds } = cfaAndCustomerIds;
  const formData = useAppSelector(getPriceListFormData);
  const { code, name } = formData;

  useEffect(() => {
    if (page === 1) {
      const disable = !(
        code &&
        name &&
        cfaIds.length !== 0
      );
      setDisableButton(disable);
    }
  }, [cfaIds, code, name, page]);

  return (
    <div className="footer">
      {page > 1 && (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            color: '#414854',
            fontSize: '14px',
            whiteSpace: 'nowrap',
          }}
        >
          {bottomData} Products based on criteria
        </span>
      )}
      <div className="right-side">
        {/* {page === 2 && (
          <div style={{ position: 'relative' }}>
            <div
              className="upload-btn"
              onClick={() => {
                setShowUploadFile(!showUploadFile);
              }}
            >
              <Icon
                type={'antdesign'}
                name={'upload'}
                size={16}
                color="#32A7E8"
              />
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: '#32A7E8',
                  fontSize: '14px',
                }}
              >
                Upload Price List
              </span>
            </div>
            {showUploadFile && (
              <div className="upload-con">
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    color: '#414854',
                    fontSize: '16px',
                  }}
                >
                  Upload Price List
                </span>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      color: '#414854',
                      fontSize: '12px',
                    }}
                  >
                    Upload invoice file
                  </span>
                  <div className="upload-file-box">
                    <div style={{ display: 'flex', gap: '10.25px' }}>
                      <Icon
                        type={'antdesign'}
                        name={'upload'}
                        size={16}
                        color="#32A7E8"
                      />
                      <span
                        style={{
                          ...theme.fontConfig.regular,
                          color: '#414854',
                          fontSize: '16px',
                        }}
                      >
                        Upload file
                      </span>
                    </div>
                    <span
                      style={{
                        ...theme.fontConfig.italic,
                        color: '#9295A5',
                        fontSize: '12px',
                      }}
                    >
                      xls, xlsx, csv file of maximum 5 mb size is supported.
                    </span>
                  </div>
                </div>
                <Button
                  onPress={() => onUpload && onUpload()}
                  plainColor="#33A7E8"
                  variant={'plain'}
                  text={'Upload'}
                  style={{
                    height: 40,
                    justifyContent: 'center',
                    borderRadius: 6,
                    alignItems: 'center',
                  }}
                  textStyle={{
                    ...theme.fontConfig.regular,
                    fontSize: 16,
                    color: '#FFFFFF',
                  }}
                />
              </div>
            )}
          </div>
        )} */}
        <Button
          onPress={() => onContinue()}
          plainColor={disableButton ? '#E6E6E6' : "#33A7E8"}
          variant={'plain'}
          text={'Continue'}
          disabled={disableButton}
          outerStyle={{ width: 187 }}
          style={{
            height: 40,
            justifyContent: 'center',
            borderRadius: 6,
            alignItems: 'center',
            right: 0,
          }}
          textStyle={{
            ...theme.fontConfig.regular,
            fontSize: 16,
            color: '#FFFFFF',
          }}
        />
      </div>
    </div>
  );
};

export default BottomView;
