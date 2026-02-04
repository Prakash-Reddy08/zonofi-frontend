import { TurnOverInvoiceValidationStatus } from '../turnover-pending-invoices/hooks/use-turnover-pending-invoices';

// Map GraphQL enum values to display names
export const VALIDATION_STATUS_MAP: Record<
  string,
  TurnOverInvoiceValidationStatus
> = {
  PARSING_FAILED: 'Parsing Failed',
  DISTRIBUTOR_NOT_FOUND: 'Distributor Not Found',
  BUYER_NOT_FOUND: 'Buyer Not Found',
  INCOMPLETE_DATA: 'Invoice Data Incomplete',
  UNMAPPED_PRODUCT: 'Products Unmapped',
  PARTIALLY_MAPPED: 'Partially Mapped',
  DUPLICATE_INVOICE: 'Duplicate Invoice',
  SUCCESSFUL: 'Successful',
};

// Reverse map for filtering - convert display names to database enum values
export const VALIDATION_STATUS_REVERSE_MAP: Record<
  TurnOverInvoiceValidationStatus,
  string
> = {
  'Parsing the invoice': '', // This might not be in enum, handle separately
  'Parsing Failed': 'PARSING_FAILED',
  'Distributor Not Found': 'DISTRIBUTOR_NOT_FOUND',
  'Buyer Not Found': 'BUYER_NOT_FOUND',
  'Invoice Data Incomplete': 'INCOMPLETE_DATA',
  'Duplicate Invoice': 'DUPLICATE_INVOICE',
  'Products Unmapped': 'UNMAPPED_PRODUCT',
  'Partially Mapped': 'PARTIALLY_MAPPED',
  Successful: 'SUCCESSFUL',
};

// Validation status options as Set for O(1) lookup performance
export const VALIDATION_STATUS_SET = new Set<TurnOverInvoiceValidationStatus>([
  'Parsing the invoice',
  'Parsing Failed',
  'Distributor Not Found',
  'Buyer Not Found',
  'Invoice Data Incomplete',
  'Duplicate Invoice',
  'Products Unmapped',
  'Partially Mapped',
  'Successful',
]);

/**
 * Maps validation status from API response to display format
 * Handles enum values, display names, and normalizes enum-style strings
 */
export const mapValidationStatus = (
  validationStatus: string | null | undefined
): TurnOverInvoiceValidationStatus | null => {
  if (!validationStatus) return null;

  // Direct map lookup (fastest path)
  if (VALIDATION_STATUS_MAP[validationStatus]) {
    return VALIDATION_STATUS_MAP[validationStatus];
  }

  // Check if already a valid display name (using Set for O(1) lookup)
  if (
    VALIDATION_STATUS_SET.has(
      validationStatus as TurnOverInvoiceValidationStatus
    )
  ) {
    return validationStatus as TurnOverInvoiceValidationStatus;
  }

  // Normalize enum-style strings (e.g., "PARSING_FAILED" -> "Parsing Failed")
  const normalized = validationStatus
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  if (
    VALIDATION_STATUS_SET.has(normalized as TurnOverInvoiceValidationStatus)
  ) {
    return normalized as TurnOverInvoiceValidationStatus;
  }

  return null;
};

export const getValidationStatusClass = (
  validationStatus: TurnOverInvoiceValidationStatus | null
) => {
  if (!validationStatus) {
    return 'turnover-pending-invoices-status turnover-pending-invoices-status--info';
  }
  switch (validationStatus) {
    case 'Successful':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--success approved-chip';
    case 'Parsing Failed':
    case 'Distributor Not Found':
    case 'Buyer Not Found':
    case 'Invoice Data Incomplete':
    case 'Products Unmapped':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--danger';
    case 'Duplicate Invoice':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--info';
    case 'Partially Mapped':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--warning';
    case 'Parsing the invoice':
    default:
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--info';
  }
};
