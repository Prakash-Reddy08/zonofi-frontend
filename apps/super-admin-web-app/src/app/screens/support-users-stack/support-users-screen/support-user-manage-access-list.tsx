import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Avatar,
  Button,
  ColumnConfig,
  ColumnKey,
  InputField,
  Modal,
  ModalType as ModelType,
  SelectDropDown,
  ThemeContext,
  colors,
  valueRequired,
} from '@zonofi/shared';
import { SHARED_SVGS as SVGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Popper } from '@mui/material';
import dayjs from 'dayjs';

interface Props {
  accessList: any[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

enum ActionType {
  EDIT_ACCESS = 'edit',
  DELETE_ACCESS = 'delete',
  ADD_ACCESS = 'add',
}

export const SupportUserManageAccessList: React.FC<Props> = ({
  accessList,
  columnConfig,
}) => {
  const { theme } = useContext(ThemeContext);
  const [isOpenModal, setIsOpenModal] = React.useState(true);
  const [actionType, setActionType] = React.useState(ActionType.ADD_ACCESS);
  const [accessDetails, setAccessDetails] = React.useState();
  const isUserActionDisable = false;
  const styles: Record<string, React.CSSProperties> = {
    underline: {
      fontSize: 16,
      fontFamily: theme.fontConfig.regular.fontFamily,
      color: theme.table.underline,
      textDecorationLine: 'underline',
    },
  };
  const manageAccess = {
    access: 'Sun Pharma',
    role: 'Admin',
    cfaLocation: 'Gwalior',
    expiryDate: '12/09/2023',
  };

  const ActionComponent = () => {
    return (
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <img src={SVGS.CreateIcon} alt="" style={{ cursor: 'pointer' }} />
        <img src={SVGS.SmallDeleteIcon} alt="" style={{ cursor: 'pointer' }} />
      </div>
    );
  };

  const accessContent = (title) => {
    return (
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Avatar title={title} />
        <div
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {title}
        </div>
      </div>
    );
  };

  const inputList = [
    {
      title: 'Customer Name*',
      enableSearch: true,
      containerStyle: {
        flex: 1,
      },
      textStyle: {
        fontSize: 14,
      },
      optionList: [{ mainText: 'Alkem - Principal', id: '12345' }],
      arrowSize: 12,
      inputHeight: 50,
      onSelect: (customerData: any) => {},
    },
    {
      title: 'Role*',
      enableSearch: true,
      containerStyle: {
        flex: 1,
      },
      textStyle: {
        fontSize: 14,
      },
      optionList: [{ mainText: 'CFA', id: '3212345' }],
      arrowSize: 12,
      inputHeight: 50,
      onSelect: (customerData: any) => {},
    },
    {
      title: 'Type*',
      enableSearch: true,
      containerStyle: {
        flex: 1,
      },
      textStyle: {
        fontSize: 14,
      },
      optionList: [{ mainText: 'CFA', id: 'afadfaj' }],
      arrowSize: 12,
      inputHeight: 50,
      onSelect: (customerData: any) => {},
    },
    {
      title: 'Select CFA Location*',
      enableSearch: true,
      containerStyle: {
        flex: 1,
      },
      textStyle: {
        fontSize: 14,
      },
      optionList: [{ mainText: '7412-CFA AIL VIJAYWADA', id: 'wewioe4' }],
      arrowSize: 12,
      inputHeight: 50,
      onSelect: (customerData: any) => {},
    },
  ];
  // <SelectDropDown
  //   enableSearch={true}
  //   title={'Customer*'}
  //   containerStyle={{
  //     flex: 1,
  //     paddingRight: 6,
  //     paddingVertical: 6,
  //   }}
  //   textStyle={{
  //     borderRadius: 6,
  //     fontSize: 14,
  //   }}
  //   optionList={customersList}
  //   arrowSize={12}
  //   inputHeight={50}
  //   onSelect={(customerData: any) => {}}
  // />;
  const inputFieldContent = () => {
    return (
      <div
        style={{
          padding: '16px',
          paddingBottom: '10px',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontWeight: 'bold',
            fontSize: 24,
            color: colors.pianoBlack.color,
            marginBottom: 2,
          }}
        >
          Edit Access
        </div>
        {inputList.map((inputProps) => (
          <SelectDropDown {...inputProps} />
        ))}
        <div style={{ flex: 1 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label={'Expiry Date*'}
              value={null ? dayjs(null) : null}
              // maxDate={dayjs(new Date())}
              // onError={(newError) => setError(newError)}
              // slotProps={{
              //   textField: {
              //     helperText: errorMessage,
              //   },
              // }}
              // slots={{
              //   popper: (props) => (
              //     <Popper {...props} sx={{ ...props.sx, zIndex: 14000 }} />
              //   ),
              // }}
              onChange={(newValue) => {}}
              format="DD/MM/YYYY"
              sx={{
                width: '100%',
                '& .MuiInputLabel-root.Mui-focused': {
                  color: colors.indigo.opacity50,
                }, //styles the label
                '& .MuiOutlinedInput-root': {
                  '&:hover > fieldset': {
                    borderColor: colors.indigo.opacity50,
                  },
                  borderRadius: '8px',
                  borderWidth: '1px',
                  fontSize: 14,
                },
              }}
            />
          </LocalizationProvider>
        </div>
        <Button
          variant={'gradient'}
          text={'Add Access'}
          onPress={() => {}}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={theme.disabledButton.background}
          textStyle={{
            ...theme.fontConfig.regular,
            color: isUserActionDisable
              ? theme.disabledButton.text
              : colors.white.color,
            fontSize: 16,
            textAlign: 'center',
          }}
          disabled={isUserActionDisable}
          outerStyle={{ marginTop: 10 }}
        />
      </div>
    );
  };
  const getRowCellDataMap = (accessList: any[]) => {
    return accessList.map((accessItem) => ({
      access: accessContent(accessItem.access),
      role: {
        title: isEmpty(accessItem.role) ? '+ Add Access' : accessItem.role,
        isHyperLink: isEmpty(accessItem.role),
        navigate: () => {
          if (isEmpty(accessItem.role)) {
            setIsOpenModal(true);
            setActionType(ActionType.ADD_ACCESS);
            setAccessDetails(accessItem);
          }
        },
      },
      cfaLocation: accessItem.cfaLocation,
      expiryDate: accessItem.expiryDate,
      action: <ActionComponent />,
    }));
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );
  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(accessList ?? []) ?? []}
      />
      <Modal
        open={isOpenModal}
        onClickClose={() => {
          setIsOpenModal(false);
        }}
        type={ModelType.MUI}
        modalContent={inputFieldContent()}
        customModalStyle={{ paddingVertical: 10 }}
      />
    </>
  );
};
