import { Parser, Builder } from 'xml2js';
import { decodeXML, encodeXML } from 'entities';
import moment from 'moment';
import { getTallyTrailBalanceWithDateRange } from './tally-customer-payload';
import { replaceSpecialCharsForNameTags } from './constants';

const shouldSanitizeTag = (tagName: string): boolean => /NAME/i.test(tagName);

const sanitizeObject = (obj: any): any => {
  if (typeof obj === 'string') {
    // Return strings as-is when no tag context
    return obj;
  } else if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  } else if (typeof obj === 'object' && obj !== null) {
    const result: Record<string, any> = {};
    for (const key in obj) {
      if (shouldSanitizeTag(key)) {
        if (typeof obj[key] === 'string') {
          result[key] = encodeXML(decodeXML(obj[key]));
        } else {
          result[key] = sanitizeObject(obj[key]);
        }
      } else {
        result[key] = sanitizeObject(obj[key]);
      }
    }
    return result;
  }
  return obj;
};

export const replaceXmlSpecialCharacters = async (
  xmlData: string
): Promise<string> => {
  if (!xmlData || typeof xmlData !== 'string') return '';

  try {
    const parser = new Parser({ explicitArray: false, mergeAttrs: true });
    const builder = new Builder({
      renderOpts: { pretty: true, indent: '  ' },
      xmldec: { version: '1.0', encoding: 'UTF-8' },
    });

    const parsed = await parser.parseStringPromise(xmlData);
    const sanitized = sanitizeObject(parsed);
    const rebuilt = builder.buildObject(sanitized);
    return rebuilt;
  } catch (error) {
    console.error('Error processing XML:', error);
    return xmlData;
  }
};

export const extractLedgerNamesFromVouchers = (xmlData: string): string[] => {
  const ledgerNamesSet = new Set<string>();

  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, 'text/xml');

    const parseError = xmlDoc.getElementsByTagName('parsererror');
    if (parseError.length > 0) {
      throw new Error('XML parsing failed with DOMParser');
    }

    const voucherNodes = xmlDoc.getElementsByTagName('VOUCHER');
    console.log('Found VOUCHER count:', voucherNodes.length);

    for (let i = 0; i < voucherNodes.length; i++) {
      const voucher = voucherNodes[i];

      const ledgerEntries = voucher.getElementsByTagName('LEDGERENTRIES.LIST');
      console.log(
        `Voucher ${i + 1} has ${ledgerEntries.length} LEDGERENTRIES.LIST nodes`
      );

      for (let j = 0; j < ledgerEntries.length; j++) {
        const ledgerNameElement =
          ledgerEntries[j].getElementsByTagName('LEDGERNAME')[0];

        if (ledgerNameElement) {
          const ledgerName = ledgerNameElement.textContent?.trim();
          if (ledgerName) {
            ledgerNamesSet.add(ledgerName);
          }
        }
      }
    }

    if (ledgerNamesSet.size === 0) {
      console.log(
        'No ledger names found with DOMParser, trying regex fallback...'
      );
      const ledgerNameRegex = /<LEDGERNAME[^>]*>([^<]+)<\/LEDGERNAME>/gi;
      let match;

      while ((match = ledgerNameRegex.exec(xmlData)) !== null) {
        const ledgerName = match[1].trim();
        if (ledgerName) {
          ledgerNamesSet.add(ledgerName);
        }
      }
    }

    const result = Array.from(ledgerNamesSet);
    console.log('Total unique ledger names found:', result.length);
    return result;
  } catch (error) {
    console.error('Error parsing XML: ', error);

    // Fallback to regex if DOMParser fails
    console.log('Trying regex fallback due to parsing error...');
    const ledgerNameRegex = /<LEDGERNAME[^>]*>([^<]+)<\/LEDGERNAME>/gi;
    let match;

    while ((match = ledgerNameRegex.exec(xmlData)) !== null) {
      const ledgerName = match[1].trim();
      if (ledgerName) {
        ledgerNamesSet.add(ledgerName);
      }
    }

    return Array.from(ledgerNamesSet);
  }
};

export const extractLedgerNamesFromCustomers = (xmlData: string): string[] => {
  const ledgerNamesSet = new Set<string>();

  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, 'text/xml');

    const parseError = xmlDoc.getElementsByTagName('parsererror');
    if (parseError.length > 0) {
      throw new Error('XML parsing failed with DOMParser');
    }

    const ledgerNodes = xmlDoc.getElementsByTagName('LEDGER');
    console.log('Found LEDGER count:', ledgerNodes.length);

    for (let i = 0; i < ledgerNodes.length; i++) {
      const ledger = ledgerNodes[i];
      const nameElement = ledger.getElementsByTagName('NAME')[0];

      if (nameElement) {
        const ledgerName = nameElement.textContent?.trim();
        if (ledgerName) {
          ledgerNamesSet.add(ledgerName);
        }
      }
    }

    if (ledgerNamesSet.size === 0) {
      console.log(
        'No ledger names found with DOMParser, trying regex fallback...'
      );
      const ledgerNameRegex = /<NAME[^>]*>([^<]+)<\/NAME>/gi;
      let match;

      while ((match = ledgerNameRegex.exec(xmlData)) !== null) {
        const ledgerName = match[1].trim();
        if (ledgerName) {
          ledgerNamesSet.add(ledgerName);
        }
      }
    }

    const result = Array.from(ledgerNamesSet);
    console.log(
      'Total unique ledger names found from customers:',
      result.length
    );
    return result;
  } catch (error) {
    console.error('Error parsing XML: ', error);

    // Fallback to regex if DOMParser fails
    console.log('Trying regex fallback due to parsing error...');
    const ledgerNameRegex = /<NAME[^>]*>([^<]+)<\/NAME>/gi;
    let match;

    while ((match = ledgerNameRegex.exec(xmlData)) !== null) {
      const ledgerName = match[1].trim();
      if (ledgerName) {
        ledgerNamesSet.add(ledgerName);
      }
    }

    return Array.from(ledgerNamesSet);
  }
};

export const extractGroupNames = (xmlData: string): string[] => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, 'text/xml');
    const groupElements = xmlDoc.getElementsByTagName('GROUP');

    const groupNames: string[] = [];
    for (let i = 0; i < groupElements.length; i++) {
      const groupName = groupElements[i].getAttribute('NAME');
      if (groupName) {
        groupNames.push(groupName.replace(/&/g, '&amp;'));
      }
    }
    return groupNames;
  } catch (error) {
    console.error('Error parsing XML with DOMParser: ', error);
    return [];
  }
};

export const combineXmlResponses = (responses: string[]): string => {
  if (!responses || responses.length === 0) {
    return '';
  }

  let combinedXmlData = '<ENVELOPE><BODY><DATA>';
  const allCollections: string[] = [];

  responses.forEach((response) => {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(response, 'application/xml');

      // Get all COLLECTION elements from this response
      const collectionElements = xmlDoc.querySelectorAll('COLLECTION');

      collectionElements.forEach((collectionElement) => {
        allCollections.push(collectionElement.outerHTML);
      });
    } catch (error) {
      console.error('Error parsing XML response for combining:', error);
    }
  });

  // Combine all collections
  combinedXmlData += allCollections.join('');
  combinedXmlData += '</DATA></BODY></ENVELOPE>';

  return combinedXmlData;
};

export const addTrialBalanceTags = (
  xmlResponse: string,
  date: string
): string => {
  try {
    const dataCollectionRegex = /<DATA[^>]*>(\s*)<COLLECTION/i;
    const match = dataCollectionRegex.exec(xmlResponse);

    if (match) {
      const dataTagEnd = match.index + match[0].indexOf('<COLLECTION');
      const beforeData = xmlResponse.substring(0, dataTagEnd);
      const afterData = xmlResponse.substring(dataTagEnd);

      const currentDate = new Date()
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, '');

      const formattedDate = date.split('-').reverse().join('');

      const tagsToInsert = `
        <TYPE>LEDGER_TRIAL_BALANCE</TYPE>
        <FROMDATE>${formattedDate}</FROMDATE>
        <TODATE>${currentDate}</TODATE>`;

      return beforeData + tagsToInsert + afterData;
    } else {
      console.log(
        'DATA and COLLECTION tags not found in trial balance response, returning original response'
      );
      return xmlResponse;
    }
  } catch (error) {
    console.error('Error adding trial balance tags:', error);
    return xmlResponse;
  }
};

export const addStockItemTags = (
  xmlResponse: string,
  divisionName?: string,
  divisionCode?: string
): string => {
  try {
    const dataCollectionRegex = /<DATA[^>]*>(\s*)<COLLECTION/i;
    const match = dataCollectionRegex.exec(xmlResponse);

    if (match) {
      const dataTagEnd = match.index + match[0].indexOf('<COLLECTION');
      const beforeData = xmlResponse.substring(0, dataTagEnd);
      const afterData = xmlResponse.substring(dataTagEnd);

      const tagsToInsert = `<TYPE>STOCK_ITEMS</TYPE>
        <DIVISION>${divisionName || ''}</DIVISION>
        <DIVISIONCODE>${divisionCode || ''}</DIVISIONCODE>`;

      return beforeData + tagsToInsert + afterData;
    } else {
      console.log(
        'DATA and COLLECTION tags not found in stock item response, returning original response'
      );
      return xmlResponse;
    }
  } catch (error) {
    console.error('Error adding stock item tags:', error);
    return xmlResponse;
  }
};

export const addLedgerTags = (
  xmlResponse: string,
  fromDate?: string,
  toDate?: string,
  divisionName?: string,
  divisionCode?: string
): string => {
  try {
    const dataCollectionRegex = /<DATA[^>]*>(\s*)<COLLECTION/i;
    const match = dataCollectionRegex.exec(xmlResponse);

    if (match) {
      const dataTagEnd = match.index + match[0].indexOf('<COLLECTION');
      const beforeData = xmlResponse.substring(0, dataTagEnd);
      const afterData = xmlResponse.substring(dataTagEnd);

      let formattedFromDate = '';

      if (fromDate) {
        if (fromDate.includes('-')) {
          formattedFromDate = fromDate.split('-').reverse().join('');
        } else {
          formattedFromDate = fromDate;
        }
      } else {
        // Default to current date if not provided
        formattedFromDate = new Date()
          .toISOString()
          .slice(0, 10)
          .replace(/-/g, '');
      }

      const tagsToInsert = `<TYPE>LEDGERS</TYPE>
        <FROMDATE>${formattedFromDate}</FROMDATE>
        <TODATE>${toDate}</TODATE>
        <DIVISION>${divisionName || ''}</DIVISION>
        <DIVISIONCODE>${divisionCode || ''}</DIVISIONCODE>`;

      return beforeData + tagsToInsert + afterData;
    } else {
      console.log(
        'DATA and COLLECTION tags not found in ledger response, returning original response'
      );
      return xmlResponse;
    }
  } catch (error) {
    console.error('Error adding ledger tags:', error);
    return xmlResponse;
  }
};

export const addVoucherTags = (
  xmlResponse: string,
  divisionName?: string,
  divisionCode?: string
): string => {
  try {
    const dataCollectionRegex = /<DATA[^>]*>(\s*)<COLLECTION/i;
    const match = dataCollectionRegex.exec(xmlResponse);

    if (match) {
      const dataTagEnd = match.index + match[0].indexOf('<COLLECTION');
      const beforeData = xmlResponse.substring(0, dataTagEnd);
      const afterData = xmlResponse.substring(dataTagEnd);

      const tagsToInsert = `<TYPE>VOUCHERS</TYPE>
      <DIVISION>${divisionName || ''}</DIVISION>
      <DIVISIONCODE>${divisionCode || ''}</DIVISIONCODE>`;

      return beforeData + tagsToInsert + afterData;
    } else {
      console.log(
        'DATA and COLLECTION tags not found in voucher response, returning original response'
      );
      return xmlResponse;
    }
  } catch (error) {
    console.error('Error adding voucher tags:', error);
    return xmlResponse;
  }
};

export const combineCustomerGroupsAndTrialBalance = (
  customerGroupsResponse: string,
  trialBalanceResponse: string
): string => {
  try {
    let combinedContent = '';

    // Extract content from customer groups response
    if (customerGroupsResponse) {
      const dataMatch = customerGroupsResponse.match(
        /<DATA[^>]*>[\s\S]*?<\/DATA>/
      );
      if (dataMatch && dataMatch[0]) {
        combinedContent += dataMatch[0].trim();
      }
    }

    // Extract content from trial balance response
    if (trialBalanceResponse) {
      const dataMatch = trialBalanceResponse.match(
        /<DATA[^>]*>[\s\S]*?<\/DATA>/
      );
      if (dataMatch && dataMatch[0]) {
        combinedContent += dataMatch[0].trim();
      }
    }

    return `<ENVELOPE><BODY>${combinedContent}</BODY></ENVELOPE>`;
  } catch (error) {
    console.error('Error combining responses:', error);
    return trialBalanceResponse || '';
  }
};

export const replaceSpecialCharacters = (
  voucherTypeNames: string[]
): string[] => {
  if (!Array.isArray(voucherTypeNames)) return [];
  return voucherTypeNames.map((name) =>
    (name || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')
  );
};

export const formatDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export const formatDateTrialBalance = (dateStr: string): string => {
  if (!dateStr || dateStr.length !== 8) {
    return new Date()
      .toISOString()
      .split('T')[0]
      .split('-')
      .reverse()
      .join('-');
  }
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);
  return `${day}-${month}-${year}`;
};

export const formatSyncDateForPreferences = (
  syncDate: string
): { dateObj: Date; formattedDate: string } => {
  if (!syncDate) {
    const defaultDate = new Date();
    return {
      dateObj: defaultDate,
      formattedDate: moment(defaultDate).format('YYYYMMDD'),
    };
  }

  const dateObj = moment(syncDate).toDate();
  const formattedDate = moment(syncDate).format('YYYYMMDD');

  return { dateObj, formattedDate };
};

const hasLedger = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/.test(response) &&
  /<(LEDGERNAME|LEDGER)\b[^>]*>/.test(
    response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/)?.[1] || ''
  );

// export const fetchTrialBalanceFromCustomerResponse = async (
//   customerResponse: string,
//   hostname: string,
//   workspaceId: string,
//   companyName: string,
//   logPrefix: string = 'customer'
// ): Promise<string | null> => {
//   if (!customerResponse) {
//     return null;
//   }

//   const ledgerNames = extractLedgerNamesFromCustomers(customerResponse);
//   console.log(
//     `Total ledger names collected from ${logPrefix}:`,
//     ledgerNames.length
//   );

//   if (ledgerNames.length === 0) {
//     console.log(
//       `No ledger names collected from ${logPrefix} processing, skipping trial balance call`
//     );
//     return null;
//   }

//   // @ts-ignore
//   const preferences = await window.electron?.getPreferences();
//   const startDate = preferences?.settings?.startDate;
//   const trialBalanceDate = startDate
//     ? formatDateTrialBalance(startDate)
//     : formatDate(new Date());

//   console.log('Calling Trial Balance API with date:', trialBalanceDate);
//   console.log('Using ledger names:', ledgerNames);

//   const trailBalancePayload = getTallyTrailBalanceWithDateRange(
//     trialBalanceDate,
//     formatDate(new Date()),
//     ledgerNames,
//     companyName
//   );

//   console.log('trailBalancePayload: ', trailBalancePayload);

//   // @ts-ignore
//   let trialBalanceResponse = await window.electron.getTrailBalance({
//     hostname,
//     xmlReqData: trailBalancePayload,
//     workspaceId,
//   });
//   console.log('trialBalanceResponse: ', trialBalanceResponse);

//   if (!trialBalanceResponse) {
//     return null;
//   }

//   trialBalanceResponse = await replaceSpecialCharsForNameTags(
//     trialBalanceResponse
//   );
//   console.log('trialBalanceResponseAfterReplacement', trialBalanceResponse);

//   if (hasLedger(trialBalanceResponse)) {
//     trialBalanceResponse = addTrialBalanceTags(
//       trialBalanceResponse,
//       trialBalanceDate
//     );
//     console.log(
//       'Modified trial balance response with tags:',
//       trialBalanceResponse
//     );
//     return trialBalanceResponse;
//   } else {
//     console.log('Empty trial balance response...');
//     return null;
//   }
// };

export function formatDateVoucherDate(dateStr: any) {
  if (!dateStr) return '';
  return `${dateStr.slice(6, 8)}-${dateStr.slice(4, 6)}-${dateStr.slice(0, 4)}`;
}

export const getFiscalYearStartDate = (): string => {
  const d = new Date();
  const fyStart = new Date(
    d.getFullYear() - (d.getMonth() + 1 < 4 ? 1 : 0),
    3,
    1
  );
  return `${fyStart.getFullYear()}${String(fyStart.getMonth() + 1).padStart(
    2,
    '0'
  )}${String(fyStart.getDate()).padStart(2, '0')}`;
};

export const getFiscalStartDateForDate = (fromDate: string): string => {
  let fiscalStartDate = getFiscalYearStartDate();

  const fromDateMoment = moment(fromDate, 'YYYYMMDD');
  const fiscalStartDateMoment = moment(fiscalStartDate, 'YYYYMMDD');

  if (fromDateMoment.isBefore(fiscalStartDateMoment)) {
    const previousFiscalYear = fiscalStartDateMoment.subtract(1, 'year');
    fiscalStartDate = `${previousFiscalYear.year()}${String(
      previousFiscalYear.month() + 1
    ).padStart(2, '0')}${String(previousFiscalYear.date()).padStart(2, '0')}`;
  }

  return fiscalStartDate;
};

export const sanitizeCompanyName = (companyName: string): string => {
  if (!companyName || typeof companyName !== 'string') return '';
  return companyName
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

export const extractExcludedStockGroupNames = (
  stockGroupXml: string,
  excludedNames: string[]
): string[] => {
  // Step 1: Remove the special character &#4; from the raw XML
  const cleanedXml = stockGroupXml?.replace(/&#4;/g, '');

  // Step 2: Parse XML
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(cleanedXml, 'text/xml');

  // Step 3: Get all STOCKGROUP nodes
  const collectionNode = xmlDoc.getElementsByTagName('COLLECTION')[0];
  if (!collectionNode) return [];

  const stockGroups = Array.from(
    collectionNode.getElementsByTagName('STOCKGROUP')
  );

  // Step 4: Build parent → children map
  const childrenMap: Record<string, string[]> = {};

  for (const group of stockGroups) {
    const nameNode = group
      .getElementsByTagName('LANGUAGENAME.LIST')[0]
      ?.getElementsByTagName('NAME.LIST')[0]
      ?.getElementsByTagName('NAME')[0];

    const parentNode = group.getElementsByTagName('PARENT')[0];

    const name = nameNode?.textContent?.trim();
    const parent = parentNode?.textContent?.trim();

    if (!name) continue;

    if (parent) {
      if (!childrenMap[parent]) childrenMap[parent] = [];
      childrenMap[parent].push(name);
    }
  }

  // Step 5: Recursive function to collect all descendants
  const collectDescendants = (name: string, acc: Set<string>) => {
    if (acc.has(name)) return;
    acc.add(name);
    const children = childrenMap[name] || [];
    for (const child of children) {
      collectDescendants(child, acc);
    }
  };

  // Step 6: Collect all excluded names
  const allExcluded = new Set<string>();
  for (const name of excludedNames) {
    collectDescendants(name, allExcluded);
  }

  // Step 7: Return as array
  return Array.from(allExcluded);
};
