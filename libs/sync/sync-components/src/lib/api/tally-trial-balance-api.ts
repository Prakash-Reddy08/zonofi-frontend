import moment from 'moment';
import {
  tallyCustomersGroupRequestPayload,
  replaceSpecialCharsForNameTags,
} from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
  getTallyTrailBalanceWithDateRange,
} from '../helpers/tally-customer-payload';
import {
  addLedgerTags,
  sanitizeCompanyName,
  getFiscalYearStartDate,
  getFiscalStartDateForDate,
} from '../helpers/xml-helpers';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

interface TallyTrialBalanceAPIProps {
  VOUCHERS_CUSTOMERS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  companyName?: string;
  companyGuid?: string;
}

export const TallyTrialBalanceAPI = async ({
  VOUCHERS_CUSTOMERS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  companyName,
  companyGuid,
}: TallyTrialBalanceAPIProps) => {
  console.log('TallyTrialBalanceAPI called');
  let trialBalanceResponse = null;
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD');
  const fiscalStartDate = getFiscalStartDateForDate(newFromDate);
  console.log('fiscalStartDate', fiscalStartDate);
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = pref?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    resolvedCompanyName || '',
    defaultWorkspaceId
  );

  console.log(
    'Request Payload TrialBalance: ',
    getTallyTrailBalanceWithDateRange(
      fiscalStartDate,
      newFromDate,
      replacedCompanyName
    )
  );
  //@ts-ignore
  trialBalanceResponse = await window.electron.getTrailBalance({
    hostname,
    fiscalStartDate,
    newFromDate,
    xmlReqData: getTallyTrailBalanceWithDateRange(
      fiscalStartDate,
      newFromDate,
      replacedCompanyName
    ),
    workspaceId: mappedWorkspaceId,
  });
  console.log('trialBalanceResponse', trialBalanceResponse);

  // Process XML responses
  if (trialBalanceResponse) {
    trialBalanceResponse = replaceSpecialCharsForNameTags(trialBalanceResponse);
    trialBalanceResponse = addLedgerTags(
      trialBalanceResponse,
      fiscalStartDate,
      newFromDate
    );
  }

  return {
    trialBalanceResponse: trialBalanceResponse || '',
  };
};
