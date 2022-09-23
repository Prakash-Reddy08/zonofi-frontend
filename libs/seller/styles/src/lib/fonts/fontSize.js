import { Platform } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

const fontSizeConfig = {
  web: {
    p1: {
      fontSize: 12,
    },
    p2: {
      fontSize: 14,
    },
    p3: {
      fontSize: 16,
    },
    smallText: {
      fontSize: 10,
    },
    h1: {
      fontSize: 24,
    },
    h2: {
      fontSize: 22,
    },
    h3: {
      fontSize: 20,
    },
    h4: {
      fontSize: 18,
    },
  },
  ios: {
    p1: {
      fontSize: 14,
    },
    p2: {
      fontSize: 16,
    },
    p3: {
      fontSize: 18,
    },
    smallText: {
      fontSize: 12,
    },
    h1: {
      fontSize: 26,
    },
    h2: {
      fontSize: 24,
    },
    h3: {
      fontSize: 22,
    },
    h4: {
      fontSize: 20,
    },
  },
  default: {
    p1: {
      fontSize: 14,
    },
    p2: {
      fontSize: 16,
    },
    p3: {
      fontSize: 18,
    },
    smallText: {
      fontSize: 12,
    },
    h1: {
      fontSize: 26,
    },
    h2: {
      fontSize: 24,
    },
    h3: {
      fontSize: 22,
    },
    h4: {
      fontSize: 20,
    },
  },
};

export const configureFontSize = EStyleSheet.create({
  p10: {
    fontSize: '10rem',
  },
  p0: {
    fontSize: '12rem',
  },
  p1: {
    fontSize: '14rem',
  },
  p2: {
    fontSize: '16rem',
  },
  p3: {
    fontSize: '18rem',
  },
  h1: {
    fontSize: '26rem',
  },
  h2: {
    fontSize: '24rem',
  },
  h3: {
    fontSize: '22rem',
  },
  h4: {
    fontSize: '20rem',
  },
});

// export default function configureFontSize(config) {
//   const fontSize = Platform.select({...fontSizeConfig, ...config});
//   return fontSize;
// }
