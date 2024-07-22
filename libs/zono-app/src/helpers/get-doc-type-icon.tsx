import Icon from 'react-native-easy-icon';
import { colors } from '../styles';
import { SVGS } from '../assets';

export const getDocTypeIcon = (type: string) => {
  switch (type) {
    case 'csv':
      return (
        <Icon
          name={'file-csv'}
          type={'font-awesome5'}
          size={40}
          color={colors['lightTheme'].limeGreen}
        />
      );
    case 'xlsx':
      return <SVGS.XlsFile />;
    case 'pdf':
      return <SVGS.PdfFile />;
    case 'txt':
      return <SVGS.TextFile />;
    default:
      return <SVGS.UnknownFile />;
  }
};
