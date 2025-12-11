import './select-template-screen.scss';
import {
  BottomModal,
  GeneratePDFContent,
  SelectedTemplate,
  useSelectTemplate,
  View,
  Text,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { ScreenWrapper } from '../../layout';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const SelectTemplateScreen = () => {
  const navigate = useNavigate();

  const {
    selectedTemplate,
    handleSelectTemplate,
    onGeneratePDF,
    showPDFDrawer,
    setShowPDFDrawer,
    generatePDFResponse,
  } = useSelectTemplate();

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Select Template',
          leftIcon: {
            icon: <ArrowLeft color="#ffffff" />,
            onPress: () => {
              navigate(-1);
            },
          },
        }}
        disableScroll
      >
        <SelectedTemplate
          selectedTemplate={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
        />
      </ScreenWrapper>
      <View className="select-template-screen-footer">
        <View
          className="select-template-screen-footer-btn"
          onPress={onGeneratePDF}
        >
          <Text className="select-template-screen-footer-btn-text font-semibold">
            Generate PDF
          </Text>
        </View>
      </View>
      <BottomModal
        isVisible={showPDFDrawer}
        showHeader={false}
        showDivider={false}
        onLeftAction={() => setShowPDFDrawer(false)}
        children={
          <GeneratePDFContent
            generatePdfApiResponse={generatePDFResponse}
            onRetry={onGeneratePDF}
            onClose={() => setShowPDFDrawer(false)}
          />
        }
      />
    </>
  );
};
