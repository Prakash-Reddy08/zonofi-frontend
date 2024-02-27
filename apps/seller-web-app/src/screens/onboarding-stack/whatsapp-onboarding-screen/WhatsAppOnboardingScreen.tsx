import React from 'react';
import { OnboardingForm } from './OnboardingForm';
import {
  ThemeContext,
  Theme,
  ListingPageBaseLayout,
  Modal,
} from '@zonofi/shared';
import { OnboardingCorousel } from './OnboardingCorousel';
import { SuccessScreen } from './SuccessScreen';
import { OnboardingSuccessModalCotent } from './SuccessModal';
import { Toast, ToastType } from '@zonofi/seller-design-system';

interface Props {}

type sKey = 'container' | 'left' | 'right';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  left: {
    flex: 1,
    display: 'flex',
  },
  right: {
    overflow: 'scroll',
    margin: 40,
    display: 'flex',
    flexDirection: 'column',
    background: '#FFFFFF',
    boxShadow: '0px 1px 12px #BFC0C2',
    border: '1px solid #ECF0F5',
    borderRadius: 12,
    flex: 0.3,
  },
});

export const WhatsAppOnboardingScreen: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [isOnboarded, setIsOnboarded] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isToastOpen, setIsToastOpen] = React.useState(false);
  const handleError = () => {
    setIsToastOpen(true);
  };
  const handleSuccess = () => {
    setTimeout(() => setIsOnboarded(true), 500);
    setIsOpen(true);
  };
  const onClose = () => {
    setIsOpen(false);
  };

  const onOpen = () => {
    setIsOpen(true);
  };

  return (
    <>
      {isOnboarded ? (
        <SuccessScreen />
      ) : (
        <ListingPageBaseLayout
          colors={Object.values([
            theme.table.linearGradient.primary,
            theme.table.linearGradient.secondary,
          ])}
        >
          <div style={styles.container}>
            <section data-name="left" style={styles.left}>
              <OnboardingCorousel />
            </section>
            <section data-name="right" style={styles.right}>
              <OnboardingForm
                handleError={handleError}
                handleSuccess={handleSuccess}
              />
            </section>
          </div>
        </ListingPageBaseLayout>
      )}
      <Modal
        open={isOpen}
        onClickClose={onClose}
        customModalStyle={{
          paddingHorizontal: 40,
          paddingTop: 80,
          paddingBottom: 40,
        }}
        modalContent={<OnboardingSuccessModalCotent onPress={onClose} />}
      />
      <Toast
        open={isToastOpen}
        setToast={setIsToastOpen}
        title={'Error!'}
        description={'Something went wrong, Please try again.'}
        toastType={ToastType.ERROR}
      />
    </>
  );
};
