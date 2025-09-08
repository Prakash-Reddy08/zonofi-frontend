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
    const baseName = path.parse(fileName).name;
    const baseNameTrimmed = baseName.trim();

    const match = baseNameTrimmed?.match(
      /(.+?)_\d{4}-\d{1,2}-\d{1,2}(?:\s*\(\d+\))?$/
    );

    if (!match) {
      console.error(
        'Voucher number could not be extracted from filename:',
        fileName
      );
      return false;
    }

    const extractedVoucherNumber = match[1]?.trim()?.toUpperCase();
    console.log('Extracted voucher number:', extractedVoucherNumber);

    const voucherNumbersPath = path.join(
      userDataPath,
      'temp_voucher_numbers.json'
    );

    if (!fs.existsSync(voucherNumbersPath)) {
      return false;
    }

    const existingData = fs.readFileSync(voucherNumbersPath, 'utf8');
    const voucherData = JSON.parse(existingData);

    // Compare against each company's voucher numbers
    for (const companyKey in voucherData) {
      const companyVouchers = voucherData[companyKey];
      if (companyVouchers?.voucherNumbers) {
        const storedVoucherNumbers = companyVouchers?.voucherNumbers?.map(
          (v: string) => String(v)?.trim()?.toUpperCase()
        );

        if (storedVoucherNumbers?.includes(extractedVoucherNumber)) {
          return true;
        }
      }
    }

    return false;
  } catch (error) {
    console.error('Error checking voucher number match:', error);
    return false;
  }
};
