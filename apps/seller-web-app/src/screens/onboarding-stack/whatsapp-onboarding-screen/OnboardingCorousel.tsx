import { Theme, ThemeContext } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { WAOnboardingPng } from './assets/pngs';
import { Z_PNGS } from '@zonofi/seller-design-system';
interface Props {}

const steps = [
  {
    text: 'Accept orders in diverse formats, including image uploads or CSV files, by entering the list of items through the chat input.',
    image: WAOnboardingPng.img1,
  },
  {
    text: 'Get instant notifications for buyer queries and quick resolution suggestions in one place.',
    image: WAOnboardingPng.img2,
  },
  {
    text: 'Access and share all your buyer order files, invoices, and ledgers easily from plus menu.',
    image: WAOnboardingPng.img3,
  },
  {
    text: 'Instantly send marketing communications, including schemes, price lists, and campaigns.',
    image: WAOnboardingPng.img4,
  },
];

type sKey =
  | 'container'
  | 'contentSection'
  | 'stepItem'
  | 'stepText'
  | 'dotContainer'
  | 'backIcon'
  | 'stepImage';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    gap: 12,
    margin: 40,
  },
  contentSection: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    flex: 1,
  },
  stepItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: 80,
    width: '80%',
  },
  stepText: {
    ...theme.fontConfig.regular,
    height: 50,
    width: '80%',
    lineHeight: 1.2,
    wordSpacing: 1,
    textAlign: 'center',
    alignSelf: 'center',
    color: '#1D1D22',
  },
  stepImage: {
    width: '100%',
    height: '80%',
    // border: '1px solid #BFC0C2',
    // borderRadius: 8,
  },
  dotContainer: {
    display: 'flex',
    gap: 6,
    cursor: 'pointer',
  },
  backIcon: {
    cursor: 'pointer',
  },
});

export const OnboardingCorousel: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [selectedStep, setSelectedStep] = React.useState(0);
  const [isPrevButtonHover, setIsPrevButtonHover] = React.useState(false);
  const [isNextButtonHover, setIsNextButtonHover] = React.useState(false);

  const next = () => {
    setSelectedStep((prevIndex) =>
      prevIndex === steps.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prev = () => {
    setSelectedStep((prevIndex) =>
      prevIndex === 0 ? steps.length - 1 : prevIndex - 1
    );
  };

  const onMouseEnterPrev = () => {
    setIsPrevButtonHover(true);
  };

  const onMouseLeavePrev = () => {
    setIsPrevButtonHover(false);
  };

  const onMouseEnterNext = () => {
    setIsNextButtonHover(true);
  };

  const onMouseLeaveNext = () => {
    setIsNextButtonHover(false);
  };

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        prev();
      } else if (event.key === 'ArrowRight') {
        next();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div style={styles.container} className="wa-onboarding-carousal">
      <img
        onClick={prev}
        src={Z_PNGS.LeftBackGreyIcon}
        height={22}
        width={16}
        style={{
          ...styles.backIcon,
          color: isPrevButtonHover ? theme.secondary : theme.text.tertiary,
        }}
        onMouseEnter={onMouseEnterPrev}
        onMouseLeave={onMouseLeavePrev}
      />
      <section data-content="content-section" style={styles.contentSection}>
        {steps.map((step, index) => (
          <div
            key={index}
            style={{
              ...styles.stepItem,
              ...{
                display: selectedStep === index ? 'flex' : 'none',
              },
            }}
          >
            <div style={styles.stepText} className="step-text">
              {step.text}
            </div>
            <img src={step.image} style={styles.stepImage} />
          </div>
        ))}
        <div style={styles.dotContainer}>
          {steps.map((_, index) => (
            <Icon
              key={index}
              name={'dot-fill'}
              type="octicon"
              size={20}
              onPress={() => setSelectedStep(index)}
              color={
                index === selectedStep ? theme.secondary : theme.text.tertiary
              }
            />
          ))}
        </div>
      </section>
      <img
        onClick={next}
        src={Z_PNGS.LeftBackGreyIcon}
        style={{
          ...styles.backIcon,
          color: isNextButtonHover ? theme.secondary : theme.text.tertiary,
          transform: 'rotate(180deg)',
        }}
        onMouseEnter={onMouseEnterNext}
        onMouseLeave={onMouseLeaveNext}
        height={22}
        width={16}
      />
    </div>
  );
};
