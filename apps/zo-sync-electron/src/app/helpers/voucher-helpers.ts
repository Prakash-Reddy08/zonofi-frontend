import * as fs from 'fs';
import * as path from 'path';

export const saveVoucherNumbersToFile = (
  voucherNumbers: string[],
  companyName: string,
  userDataPath: string
): void => {
  try {
    const voucherNumbersPath = path.join(
      userDataPath,
      'temp_voucher_numbers.json'
    );
    console.log('called save vouchers');

    let existingVoucherData = {};
    if (fs.existsSync(voucherNumbersPath)) {
      try {
        const existingData = fs.readFileSync(voucherNumbersPath, 'utf8');
        existingVoucherData = JSON.parse(existingData);
      } catch (error) {
        console.error('Error reading existing voucher numbers file:', error);
        existingVoucherData = {};
      }
    }

    const companyKey = companyName;

    if (voucherNumbers.length === 0) {
      delete existingVoucherData[companyKey];
      console.log(
        `No voucher numbers for company ${companyKey}, removed from file`
      );
    } else {
      existingVoucherData[companyKey] = {
        lastUpdated: new Date().toISOString(),
        totalVouchers: voucherNumbers.length,
        voucherNumbers: voucherNumbers,
      };
      console.log(
        `Updated voucher numbers for company ${companyKey}: ${voucherNumbers.length} vouchers`
      );
    }

    fs.writeFileSync(
      voucherNumbersPath,
      JSON.stringify(existingVoucherData, null, 2)
    );
    console.log('Voucher numbers saved to:', voucherNumbersPath);
  } catch (error) {
    console.error('Error saving voucher numbers to JSON:', error);
  }
};

export const isVoucherNumberMatching = (
  fileName: string,
  userDataPath: string
): boolean => {
  try {
    const voucherNumberMatch = fileName.match(/^(\d+)_/);
    if (!voucherNumberMatch) {
      return false;
    }

    const extractedVoucherNumber = voucherNumberMatch[1];

    const voucherNumbersPath = path.join(
      userDataPath,
      'temp_voucher_numbers.json'
    );

    if (!fs.existsSync(voucherNumbersPath)) {
      return false;
    }

    const existingData = fs.readFileSync(voucherNumbersPath, 'utf8');
    const voucherData = JSON.parse(existingData);

    for (const companyKey in voucherData) {
      const companyVouchers = voucherData[companyKey];
      if (
        companyVouchers.voucherNumbers &&
        companyVouchers.voucherNumbers.includes(extractedVoucherNumber)
      ) {
        return true;
      }
    }

    return false;
  } catch (error) {
    console.error('Error checking voucher number match:', error);
    return false;
  }
};
