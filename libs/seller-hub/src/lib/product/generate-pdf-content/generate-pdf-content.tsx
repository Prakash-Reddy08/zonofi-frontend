import React from 'react';
import './generate-pdf-content.scss';
import { Text, View } from '../../common';
import { PNGS, SVGS } from '../../assets';
import { CommonButton } from '../../components';
import { useGeneratePdfContent } from './use-generate-pdf-content';
import Lottie from 'lottie-react';
import loadingAnimation from '../../assets/lottie-loader.json';
import { handleShare } from '../../helper';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';

interface GeneratePDFContentProps {
  generatePdfApiResponse: any;
  onRetry: () => void;
  onClose: () => void;
}

export const GeneratePDFContent: React.FC<GeneratePDFContentProps> = ({
  generatePdfApiResponse,
  onRetry,
  onClose,
}) => {
  const { downloading, copied, setCopied, handleDownloadPdf, blobObj } =
    useGeneratePdfContent(generatePdfApiResponse);

  return (
    <View className="generate-pdf-content">
      {!generatePdfApiResponse?.isSuccess &&
        generatePdfApiResponse?.isLoading &&
        !generatePdfApiResponse?.error && (
          <View className="generate-pdf-content-loading-container">
            <View className="generate-pdf-content-loading-container-image">
              <Lottie
                animationData={loadingAnimation}
                loop={true}
                width={197}
                height={197}
              />
            </View>
            <Text className="generate-pdf-content-loading-container-info-title font-semibold">
              Pdf is generating, please wait...
            </Text>
          </View>
        )}
      {!generatePdfApiResponse?.isLoading && generatePdfApiResponse?.error && (
        <View className="generate-pdf-content-loading-container">
          <View className="generate-pdf-content-loading-container-image">
            <picture>
              <source srcSet={PNGS.Failed} type="image/webp" />
              <img
                src={PNGS.Failed}
                alt="failed to generate pdf icon"
                width={200}
                height={200}
              />
            </picture>
          </View>
          <View className="generate-pdf-content-loading-container-info">
            <Text className="generate-pdf-content-loading-container-info-title font-semibold">
              PDF generation failed!
            </Text>
            <Text className="generate-pdf-content-loading-container-info-description font-semibold">
              You can retry generating the PDF.
            </Text>
            <CommonButton
              text="Retry"
              onPress={onRetry}
              startIcon={SVGS.Retry}
              buttonStyle="generate-pdf-content-success-container-link-btn primary-bg font-semibold"
              textStyle="primary-txt"
            />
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
                onPress={() =>
                  blobObj &&
                  handleShare(blobObj, 'Product Catalogue', [onClose])
                }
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
                startIcon={
                  <DownloadIcon color="black" width={20} height={20} />
                }
                loading={downloading}
              />
            </View>
          </View>
        )}
    </View>
  );
};
