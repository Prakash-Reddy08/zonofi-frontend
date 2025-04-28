import { FileUploadOutput } from '@zonofi/common';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';
import axios from 'axios';
import React from 'react';

interface PaymentProofUploadProps {
  onUploadClick: () => void;
  uploadedFileDetails: FileUploadOutput[];
  parseFile: (file: File) => void;
  setSelectedUploadedFileDetails: React.Dispatch<React.SetStateAction<File>>;
  onPaymentProofClick: () => void;
  selectedUploadedFileDetails: File;
  deleteFile: (file: File) => void;
  parsedFile: File;
  files: { fileName: string; file: File }[];
}

export const PaymentProofUpload: React.FC<PaymentProofUploadProps> = ({
  onUploadClick,
  uploadedFileDetails,
  parseFile,
  setSelectedUploadedFileDetails,
  selectedUploadedFileDetails,
  onPaymentProofClick,
  deleteFile,
  parsedFile,
  files,
}) => {
  async function urlToFile(url: string) {
    const response = await axios.get(url, {
      method: 'get',
      responseType: 'blob',
    });
    return response.data;
  }

  return (
    <div className="payment-proof-upload">
      <div className="payment-proof-upload-header">
        <div className="payment-proof-upload-header-left">
          <span className="payment-proof-upload-header-left-heading primary-font-semibold">
            Upload your payment receipt
          </span>
          <span className="payment-proof-upload-header-left-sub-heading primary-font-regular">
            We accept JPG, PDF, PNG Upto 5MB
          </span>
        </div>
        <div
          className="payment-proof-upload-header-right-btn"
          onClick={onUploadClick}
        >
          <img
            src={SHARED_SVGS.UploadBlueIcon}
            className="payment-proof-upload-header-right-btn-icon"
          />
          <span className="payment-proof-upload-header-right-btn-text primary-font-semibold">
            Upload
          </span>
        </div>
      </div>
      <div className="payment-proof-upload-body">
        {files?.map((item) => {
          return (
            <div
              className="payment-proof-upload-body-file"
              onClick={() => {
                onPaymentProofClick();
                setSelectedUploadedFileDetails(item?.file);
              }}
              style={
                selectedUploadedFileDetails === item?.file
                  ? { borderColor: '#32a7e8' }
                  : {}
              }
            >
              <img
                src={
                  parsedFile === item?.file
                    ? SHARED_SVGS.AcceptTick
                    : SHARED_SVGS.ImageIcon
                }
                alt=""
                style={
                  parsedFile === item?.file
                    ? { width: '15px', height: '15px' }
                    : {}
                }
              />
              <span className="primary-font-regular">
                {item?.fileName.length > 11
                  ? `${item.fileName.slice(0, 11)}...`
                  : item.fileName}
              </span>
              <Tooltip title="Parse">
                <img
                  src={SHARED_SVGS.ParseFileIcon}
                  alt=""
                  onClick={(e) => {
                    e.stopPropagation();
                    parseFile(item?.file);
                  }}
                  className="payment-proof-upload-body-file-icon-btn"
                />
              </Tooltip>
              <Tooltip title="Delete">
                <img
                  src={SHARED_SVGS.DeleteIconRed}
                  alt=""
                  className="payment-proof-upload-body-file-icon-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFile(item?.file);
                  }}
                />
              </Tooltip>
            </div>
          );
        })}
        {uploadedFileDetails?.map((item) => (
          <div
            className="payment-proof-upload-body-file"
            onClick={() => {
              onPaymentProofClick();
              setSelectedUploadedFileDetails(item?.file);
            }}
            style={
              selectedUploadedFileDetails === item?.file
                ? { borderColor: '#32a7e8' }
                : {}
            }
          >
            <img
              src={
                parsedFile === item?.file
                  ? SHARED_SVGS.AcceptTick
                  : SHARED_SVGS.ImageIcon
              }
              alt=""
              style={
                parsedFile === item?.file
                  ? { width: '15px', height: '15px' }
                  : {}
              }
            />
            <span className="primary-font-regular">
              {item?.name.length > 11
                ? `${item.name.slice(0, 11)}...`
                : item.name}
            </span>
            <Tooltip title="Parse">
              <img
                src={SHARED_SVGS.ParseFileIcon}
                alt=""
                onClick={(e) => {
                  e.stopPropagation();
                  parseFile(item?.file);
                }}
                className="payment-proof-upload-body-file-icon-btn"
              />
            </Tooltip>
            <Tooltip title="Delete">
              <img
                src={SHARED_SVGS.DeleteIconRed}
                alt=""
                className="payment-proof-upload-body-file-icon-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteFile(item?.file);
                }}
              />
            </Tooltip>
          </div>
        ))}
      </div>
    </div>
  );
};
