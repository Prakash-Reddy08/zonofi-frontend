import NxWelcome from './nx-welcome';
import { getFormattedAmount } from '@zonofi/common';
import { SHARED_SVGS, StatusVariants } from '@zonofi/shared';
import { AvailableApps } from '@zonofi/seller-erp-stack';
import { AppListCodes } from '@zonofi/seller-rtk-store';
import { Tag } from '@zonofi/seller-design-system';
import { ZoInputText } from '@zonofi/zo-components';
import { Spinner } from '@zonofi/commerce-common';
import { ButtonPayload } from '@zonofi/chats-common';

import React, { Suspense, lazy } from 'react';

const RemoteApp = lazy(() => import('remote_app/Module'));

export function App() {
  console.log('SHARED_SVGS.BulbIcon: ', SHARED_SVGS.BulbIcon);
  const x: AvailableApps = {
    id: AppListCodes.ZOHO,
    title: '',
    description: '',
    logoSrc: '',
    isInstalled: false,
  };
  const y: ButtonPayload = {
    customerId: '',
  };
  console.log('x: ', x);
  console.log('y: ', y);
  return (
    <div>
      <Suspense fallback={<div>Loading remote…</div>}>
        <RemoteApp />
      </Suspense>
      {getFormattedAmount(2340000)}
      <Spinner />
      <Tag text="Hello" variant={StatusVariants.ERROR} />
      <ZoInputText name="" onBlur={() => {}} />
      <img src={SHARED_SVGS.BulbIcon} />
      <SHARED_SVGS.RejectCross />
      <NxWelcome title="test" />
    </div>
  );
}

export default App;
