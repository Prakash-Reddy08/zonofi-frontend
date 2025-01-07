import React, { useContext, useEffect, useState } from 'react';
import './list.scss';
import { Button, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { PriceListState, useAppSelector } from '@zonofi/seller-rtk-store';

interface BottomViewProps {
  priceListData: PriceListState;
  onContinue: () => void;
  page: number;
  bottomData: number;
}

/**
 * Bottom view of the price list module
 */
export const BottomView: React.FC<BottomViewProps> = ({
  bottomData,
  onContinue,
  page,
  priceListData,
}) => {
  const [disableButton, setDisableButton] = useState(true);
  const [showUploadFile, setShowUploadFile] = useState(false); // TODO
  const currentTheme = useContext(ThemeContext); // theme context
  const [modifiedCount, setModifiedCount] = useState(0);
  const { theme } = currentTheme;
  const {
    code,
    name,
    codeErr,
    cfaIds,
    customerIds,
    pincode,
    modifiedList,
    segmentIds,
  } = priceListData;

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

  useEffect(() => {
    console.log(code, codeErr, name, cfaIds, customerIds, segmentIds);
    if (page === 1) {
      const disable = !(
        code &&
        !codeErr &&
        name &&
        (segmentIds?.length !== 0 ||
          cfaIds.length !== 0 ||
          customerIds.length !== 0)
      );

      setDisableButton(disable);
    }
  }, [cfaIds, code, name, page, codeErr, segmentIds, customerIds]);

  useEffect(() => {
    if (page === 2 && !getUpdatePriceListValue()) {
      // const isModified = modifiedList.some((item) => item.isModified);

      // if (!isModified) {
      //   setDisableButton(true);
      //   return;
      // }
      
      const disable = modifiedList.some((item) => {
        // Check if either ptr or pts is missing or empty
        return !(item.price);
      });

      setDisableButton(disable);
    }
  }, [modifiedList, page]);

  useEffect(() => {
    const count = modifiedList.filter((item) => item.isModified).length;
    setModifiedCount(count);
  }, modifiedList)

  return (
    <div className="price-list-upload-footer">
      {page > 1 && (
        <div style={{ display: 'flex', gap: '1rem' }}>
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
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <Icon
              type={'material-community'}
              name={'pencil'}
              size={14}
              color="#414854"
            />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: '#414854',
                whiteSpace: 'nowrap',
              }}
            >
              {modifiedCount} Modified
            </span>
          </div>
        </div>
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
          plainColor={disableButton ? '#E6E6E6' : '#33A7E8'}
          variant={'plain'}
          text={
            page === 3
              ? getUpdatePriceListValue()
                ? 'Update Rule'
                : 'Create Rule'
              : 'Continue'
          }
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
