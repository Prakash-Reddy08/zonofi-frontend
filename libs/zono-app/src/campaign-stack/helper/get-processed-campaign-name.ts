import { startCase } from 'lodash';

export function processCampaignName(input: string) {
    const zonoIndex = input.indexOf('zono');
  
    let endIndex = input.length;
    if (zonoIndex !== -1) {
      endIndex = zonoIndex;
    }
  
    const result = input.substring(0, endIndex)
      .replace(/_(\d+)/g, (match, p1) => ` ${p1.padStart(2, '0')}`)
      .replace(/_/g, ' ')
      .trim();
  
    return startCase(result);
  }
