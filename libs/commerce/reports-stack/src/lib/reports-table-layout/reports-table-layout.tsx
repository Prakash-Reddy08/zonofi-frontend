import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import * as React from 'react';

export interface IReportsTableLayout {
  children?: React.ReactNode;
}

export function ReportsTableLayout(props: IReportsTableLayout) {
  const { theme } = React.useContext(ThemeContext);
  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        flex: 1,
        borderRadius: 4,
        overflow: 'hidden',
        margin: 8,
        height: '100%',
      }}
    >
      {props?.children}{' '}
    </LinearGradientCard>
  );
}
