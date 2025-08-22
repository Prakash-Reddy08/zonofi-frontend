import React, { useEffect, useState } from 'react';
import './choose-plan-screen.scss';
import { CustomCarousal, PNGS, Text, View } from '@zonofi/seller-hub';
import ZotokLogo from '@zonofi/svg-kit/zotok-logo.svg';
import { ReactComponent as WhatsappIcon } from '@zonofi/svg-icons/whatsapp-icon.svg';
import { ReactComponent as CopyIcon } from '@zonofi/svg-icons/copy.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/share.svg';
import { useNavigate } from 'react-router-dom';

const choosePlanCarousalImages = [
  PNGS.ChoosePlanCarousalImg1,
  PNGS.ChoosePlanCarousalImg1,
  PNGS.ChoosePlanCarousalImg1,
  PNGS.ChoosePlanCarousalImg1,
  PNGS.ChoosePlanCarousalImg1,
];

export const ChoosePlan: React.FC = () => {
  const navigate = useNavigate();

  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyLink = async (e: React.MouseEvent) => {
    setCopied(true);
    setTimeout(async () => {
      if (navigator.clipboard)
        await navigator.clipboard.writeText(
          `https://app-${
            process.env.NX_APP_ENV === 'PROD' ? 'prod' : 'qa'
          }.zono.digital/login`,
        );
      setCopied(false);
    }, 1500);
  };

  const handleShareLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'WABA Setup Link',
          text: 'Please open this link on a desktop browser to continue with WABA setup',
          url: `https://app-${process.env.NX_APP_ENV}.zono.digital/login`,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      alert(
        'Share functionality is not supported in this browser. You can copy the link manually.',
      );
    }
  };

  useEffect(() => {
    console.log('copied state : ', copied);
  }, [copied]);

  return (
    <View className="choose-plan-screen">
      <View className="choose-plan">
        <nav className="choose-plan-nav">
          <img
            src={ZotokLogo}
            height={34}
            alt="zotok logo"
            onClick={() => {
              navigate('/');
            }}
          />
          <View className="choose-plan-nav-info">
            <Text className="choose-plan-nav-info-header font-semibold">
              Continue on desktop to
            </Text>
            <Text className="choose-plan-nav-info-subHeader font-semibold">
              Grow revenue by <WhatsappIcon width={24} height={24} /> WhatsApp
              Campaigns!
            </Text>
          </View>
        </nav>
        <Text className="choose-plan-info font-regular">
          This next step needs a larger screen (multi‑panel view). We’ll move
          your session and pick up exactly where you left off.
        </Text>
        <CustomCarousal carousalItems={choosePlanCarousalImages} />
        <View className="choose-plan-container font-regular">
          <View className="choose-plan-container-info">
            <Text className="choose-plan-container-info-header font-semibold">
              Kindly open the link on your laptop to experience the full product
              in action.
            </Text>
            <Text className="choose-plan-container-info-subHeader">
              We’ll generate a secure magic link that restores your current
              state on desktop.
            </Text>
          </View>
          <View className="choose-plan-container-content">
            <View className="choose-plan-container-content-link font-semibold">
              <a
                className="choose-plan-container-content-link-text"
                href={`https://app-${
                  process.env.NX_APP_ENV === 'PROD' ? 'prod' : 'qa'
                }.zono.digital/login`}
              >
                https://app-{process.env.NX_APP_ENV === 'PROD' ? 'prod' : 'qa'}
                .zono.digital/login
              </a>
            </View>
            <View className="choose-plan-container-content-btns">
              <View
                className="choose-plan-container-content-btns-btn"
                onPress={handleCopyLink}
              >
                {copied ? (
                  <Text className="choose-plan-container-content-btns-btn-text font-semibold ">
                    Link Copied...
                  </Text>
                ) : (
                  <>
                    <CopyIcon width={20} height={20} color="#32A7E8" />
                    <Text className="choose-plan-container-content-btns-btn-text font-semibold">
                      Copy Link
                    </Text>
                  </>
                )}
              </View>
              <View
                className="choose-plan-container-content-btns-btn"
                onPress={handleShareLink}
              >
                <ShareIcon width={20} height={20} color="#32A7E8" />
                <Text className="choose-plan-container-content-btns-btn-text font-semibold">
                  Share Link
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
