import * as React from 'react';

export interface IReportsBaseLayoutProps {
  children?: React.ReactNode;
}

export function ReportsBaseLayout(props: IReportsBaseLayoutProps) {
  return <div className="report">{props?.children}</div>;
}
