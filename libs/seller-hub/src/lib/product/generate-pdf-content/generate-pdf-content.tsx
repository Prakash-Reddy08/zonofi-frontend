import React, { useState } from 'react';
import './generate-pdf-content.scss';
import { Text, View } from '../../common';
import { PNGS, SVGS } from '../../assets';
import { CommonButton } from '../../components';
import { useGeneratePdfContent } from './use-generate-pdf-content';

interface GeneratePDFContentProps {
  generatePdfApiResponse: any;
  onClose: () => void;
}

export const GeneratePDFContent: React.FC<GeneratePDFContentProps> = ({
  generatePdfApiResponse,
  onClose,
}) => {
  const { downloading, copied, setCopied, handleShare, handleDownloadPdf } =
    useGeneratePdfContent(generatePdfApiResponse, onClose);

  return (
    <View className="generate-pdf-content">
      {!generatePdfApiResponse?.isSuccess && (
        <View className="generate-pdf-content-loading-container">
          <View className="generate-pdf-content-loading-container-image">
            <img
              src={PNGS.LoadingSandTimer}
              alt="generating-pdf-loading-indicator"
              width={197}
              height={197}
            />
          </View>
          <View className="generate-pdf-content-loading-container-info">
            <Text className="generate-pdf-content-loading-container-info-title font-semibold">
              PDF in Generating...
            </Text>
            <Text className="generate-pdf-content-loading-container-info-description font-semibold">
              Pdf is generating please wait for sometime...
            </Text>
          </View>
        </View>
      )}
      {!generatePdfApiResponse?.isLoading &&
        generatePdfApiResponse?.isSuccess &&
        generatePdfApiResponse?.data && (
          <View className="generate-pdf-content-success-container">
            <View className="generate-pdf-content-success-container-image">
              <img
                src={SVGS.SuccesIcon}
                alt="generate-pdf-response-success"
                width={120}
                height={120}
              />
            </View>
            <View className="generate-pdf-content-success-container-info">
              <Text className="generate-pdf-content-success-container-info-title font-semibold">
                PDF has been Generated Successfully!
              </Text>
              <Text className="generate-pdf-content-success-container-info-description font-regular">
                Pdf Generated successfully, download to view the contents
              </Text>
            </View>
            <View className="generate-pdf-content-success-container-link">
              <View className="generate-pdf-content-success-container-link-container font-regular">
                <Text className="generate-pdf-content-success-container-link-container-link">
                  {generatePdfApiResponse?.data}
                </Text>
                <View
                  className="generate-pdf-content-success-container-link-container-image"
                  onPress={() => {
                    navigator.clipboard.writeText(generatePdfApiResponse?.data);
                    setCopied(true);
                    setTimeout(() => {
                      setCopied(false);
                    }, 2000);
                  }}
                >
                  {!copied && (
                    <img
                      src={SVGS.CopyIcon}
                      alt="copy link button"
                      width={20}
                      height={20}
                    />
                  )}
                  {copied && (
                    <Text className="generate-pdf-content-success-container-link-container-text font-regular">
                      Copied!
                    </Text>
                  )}
                </View>
              </View>
              <CommonButton
                onPress={handleShare}
                buttonStyle="generate-pdf-content-success-container-link-btn primary-bg font-semibold"
                text="Share"
                textStyle="primary-txt"
                startIcon={SVGS.Share}
              />
              <CommonButton
                onPress={() =>
                  handleDownloadPdf(
                    generatePdfApiResponse?.data,
                    'product_catalogue.pdf'
                  )
                }
                buttonStyle="generate-pdf-content-success-container-link-btn secondary-bg font-semibold"
                text="Download"
                textStyle="secondary-txt"
                startIcon={SVGS.Download}
                loading={downloading}
              />
            </View>
          </View>
        )}
    </View>
  );
};
