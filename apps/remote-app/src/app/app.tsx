import NxWelcome from './nx-welcome';
import { getFormattedAmount } from '@zonofi/common';
import { SHARED_SVGS, StatusVariants } from '@zonofi/shared';
import { AvailableApps } from '@zonofi/seller-erp-stack';
import { AppListCodes } from '@zonofi/seller-rtk-store';
import { Tag } from '@zonofi/seller-design-system';
import { ZoInputText } from '@zonofi/zo-components';
import { Spinner } from '@zonofi/commerce-common';
import { ButtonPayload } from '@zonofi/chats-common';

export function App() {
  return (
    <div>
      {getFormattedAmount(2340000)}
      <Spinner />
      <Tag text="Hello" variant={StatusVariants.ERROR} />
      <ZoInputText name="" onBlur={() => {}} />
      <img src={SHARED_SVGS.BulbIcon} />
      <SHARED_SVGS.RejectCross />
      <NxWelcome title="remote-app" />
    </div>
  );
}

export default App;
