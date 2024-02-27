import { Z_PNGS } from '@zonofi/seller-design-system';
import { SHARED_SVGS, Theme, ThemeContext } from '@zonofi/shared';
import React from 'react';
import { launchWhatsAppSignup } from './launch-whatsApp-signup';

interface Props {
  handleError: () => void;
  handleSuccess: () => void;
  handleBackgrounBlur: () => void;
}

type sKey =
  | 'container'
  | 'form'
  | 'textNormalBlack'
  | 'textBoldBlack'
  | 'intro'
  | 'instructionSection'
  | 'bottomSection'
  | 'bottomlink'
  | 'button'
  | 'textUnderline';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    background: '#FFFFFF',
    boxShadow: '0px 1px 12px #BFC0C2',
    border: '1px solid #ECF0F5',
    borderRadius: 12,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 80,
    paddingInline: 40,
    paddingTop: 60,
    paddingBottom: 40,
  },
  textNormalBlack: {
    ...theme.fontConfig.regular,
    fontSize: 20,
    color: '#1D1D22',
  },
  textBoldBlack: {
    ...theme.fontConfig.bold,
    fontSize: 20,
    color: '#1D1D22',
  },
  intro: {
    display: 'flex',
    flexDirection: 'column',
  },
  instructionSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  bottomSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  button: {
    ...theme.fontConfig.regular,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#FFFFFF',
    background: theme.secondary,
    borderRadius: 4,
    border: 'transparent',
    paddingBlock: 12,
    cursor: 'pointer',
  },
  bottomlink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    // @ts-ignore
    textWrap: 'nowrap',
  },
  textUnderline: {
    ...theme.fontConfig.regular,
    textAlign: 'center',
    textDecoration: 'underline',
    color: theme.secondary,
    fontSize: 14,
    cursor: 'pointer',
  },
});

const intructions = [
  {
    icon: SHARED_SVGS.FacebookGreyIcon,
    text: 'Prepare your Facebook login details. If you don’t have an account, create one.',
  },
  {
    icon: SHARED_SVGS.FormGreyIcon,
    text: 'Ensure you have your business information and address ready to complete the form.',
  },
  {
    icon: SHARED_SVGS.MobileGreyIcon,
    text: 'Keep your Zono registered mobile number active for WhatsApp registration and verification.',
  },
];
export const OnboardingForm: React.FC<Props> = ({
  handleSuccess,
  handleError,
  handleBackgrounBlur,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  return (
    <>
      <img
        style={{ height: '20%', width: '100%' }}
        src={Z_PNGS.WhatsAppBgWhite}
      />
      <section style={styles.form} className="form">
        <div data-intro="intro-section" style={styles.intro}>
          <div style={styles.textNormalBlack}>Welcome to </div>
          <div style={{ display: 'flex', gap: 4 }}>
            <img src={SHARED_SVGS.WhatsAppIcon} />
            <div style={styles.textBoldBlack}>WhatsApp Business</div>
          </div>
        </div>
        <div
          data-instruction="instruction-section"
          style={styles.instructionSection}
        >
          <span style={{ ...styles.textNormalBlack, fontSize: 16 }}>
            Instructions
          </span>
          {intructions.map((item) => (
            <div style={{ display: 'flex', gap: 8 }}>
              <img src={item.icon} />
              <div
                style={{
                  ...styles.textNormalBlack,
                  fontSize: 14,
                  lineHeight: 1.2,
                  wordSpacing: 1.2,
                }}
              >
                {item.text}
              </div>
            </div>
          ))}
        </div>
        <div data-intro="bottom-section" style={styles.bottomSection}>
          <button
            style={styles.button}
            onClick={() =>
              launchWhatsAppSignup(
                handleSuccess,
                handleError,
                handleBackgrounBlur
              )
            }
          >
            {' '}
            Register Now
          </button>
          <div style={styles.bottomlink}>
            <span
              style={{
                ...styles.textNormalBlack,
                fontSize: 14,
              }}
            >
              Or we will register for you,
            </span>
            <span style={styles.textUnderline}>Just fill the form</span>
          </div>
        </div>
      </section>
    </>
  );
};
