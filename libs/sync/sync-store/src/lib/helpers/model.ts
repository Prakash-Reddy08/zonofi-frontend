export interface ColumnConfig {
  name: string;
  field?: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
  icon?: any;
  alignment?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  isHyperlink?: boolean;
  isVisible?: boolean;
  isCheckboxField?: boolean;
  checkboxIcon?: string;
  isComponent?: boolean;
  handleCheckboxClick?: () => void;
  color?: string;
  headerColor?: string;
  headerFontSize?: number;
  headerExtra?: {
    type: string;
    title?: string;
    details?: string;
    handleClick?: React.Dispatch<React.SetStateAction<boolean>>;
  };
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  permissions?: Array<string>;
  status?: string[];
  paddingLeft?: number;
}
