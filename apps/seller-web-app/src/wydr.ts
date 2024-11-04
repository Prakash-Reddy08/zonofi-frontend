import React from 'react';

if (process.env.NODE_ENV === 'development') {
  import('@welldone-software/why-did-you-render').then((whyDidYouRender) => {
    import('react-redux').then((ReactRedux) => {
      whyDidYouRender.default(React, {
        // trackAllPureComponents: true,
        // trackExtraHooks: [[ReactRedux, 'useSelector']],
      });
    });
  });
}
