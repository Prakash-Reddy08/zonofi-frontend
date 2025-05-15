import React from 'react';
import i18next from 'i18next';

export function useTranslation() {
  const [translate, setTranslate] = React.useState(() =>
    i18next.t.bind(i18next)
  );

  React.useEffect(() => {
    const onChange = () => setTranslate(() => i18next.t.bind(i18next));
    i18next.on('languageChanged', onChange);
    return () => i18next.off('languageChanged', onChange);
  }, []);

  return { getString: translate };
}
