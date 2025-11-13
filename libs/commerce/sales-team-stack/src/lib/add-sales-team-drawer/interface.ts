export interface SalesTeamDetailsList {
  name: string;
  mobile: string;
  email: string;
  code: string;
  role: string;
}
export interface ValidationResult {
  error: boolean;
  message: string;
}

export interface TeamMemberDataValidationType {
  name: ValidationResult;
  mobile: ValidationResult;
  email: ValidationResult;
  code: ValidationResult;
  role: ValidationResult;
}

export interface OpenMemberDrawerProps {
  open: boolean;
  drawer: 'New' | 'Edit';
}
