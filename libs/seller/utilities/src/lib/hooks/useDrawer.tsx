import React, { useContext } from 'react';
import { DrawerTab, SVGS, TabBarItem } from '@zonofi/commerce-design-system';
import {
  DrawerConfigValues,
  DrawerKey,
  DrawerBlock,
  colors,
  DrawerSection,
  ThemeContext,
  DrawerInput,
  CustomSvg,
} from '@zonofi/shared';
import { SelectChangeEvent, TextField } from '@mui/material';

interface useDrawerProps {
  drawerConfig: Record<any, DrawerConfigValues>;
  onChange: (
    e:
      | React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
      | SelectChangeEvent<string>,
    name: string
  ) => any;
  formDetails: any;
  tabIcons?: {
    icon: string;
    focused: string;
  }[];
}

export const useDrawer = ({
  drawerConfig,
  onChange,
  formDetails,
  tabIcons,
}: useDrawerProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const tabs = Object.keys(drawerConfig)?.map((key, index) => {
    const tabKey = key as DrawerKey;
    const tabDetails = drawerConfig[tabKey];
    const tabHeading = tabDetails?.tabName;
    const tabSections = tabDetails?.sections;

    const renderInput = (drawerInput: DrawerInput, index: number) => {
      switch (drawerInput?.inputType) {
        case 'textInput':
          return (
            <TextField
              variant="outlined"
              inputProps={{ style: { fontSize: 13 } }}
              InputLabelProps={{ style: { fontSize: 13 } }}
              label={drawerInput?.label}
              name={drawerInput?.name}
              id={drawerInput?.name}
              key={index}
              required={drawerInput?.required}
              onChange={(e) => onChange(e, drawerInput?.name)}
              value={formDetails[drawerInput?.name]}
              style={{
                flex: 1,
                marginLeft: 5,
                marginRight: 5,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            />
          );
        case 'dropdownInput':
          return (
            <TextField
              variant="outlined"
              //   inputProps={{ style: { fontSize: 13 } }}
              //   InputLabelProps={{ style: { fontSize: 13 } }}
              //   label={drawerInput?.label}
              //   name={drawerInput?.name}
              //   id={drawerInput?.name}
              //   key={index}
              //   required={drawerInput?.required}
              //   onChange={(e) => onChangeText(e, name)}
              //   value={''}
              //   style={{
              //     flex: 1,
              //     marginLeft: 5,
              //     marginRight: 5,
              //     fontFamily: theme.fontConfig.regular.fontFamily,
              //   }}
            />
          );
        default:
          return null;
      }
    };

    const drawerBlock = (block: DrawerBlock, index: number) => {
      return (
        <div
          id="drawerBlock"
          key={index}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'row',
            marginBottom: 15,
          }}
        >
          {block?.inputs?.map((input, index) => {
            return renderInput(input, index);
          })}
        </div>
      );
    };

    const drawerSection = (section: DrawerSection, lastSection: boolean) => {
      return (
        <div
          id="drawerSection"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: colors.grey.color,
            borderBottomStyle: lastSection ? 'hidden' : 'solid',
            paddingBottom: 25,
            marginBottom: 25,
          }}
        >
          <p
            style={{
              fontSize: 16,
              marginTop: 0,
              marginLeft: 5,
              ...theme.fontConfig.bold,
            }}
          >
            {section?.sectionName}
          </p>

          {section?.blocks?.map((block, index) => {
            return drawerBlock(block, index);
          })}
        </div>
      );
    };

    const drawerForm = (tabSections: DrawerSection[]) => {
      return (
        <div
          id="drawerFormRoot"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            paddingLeft: 15,
            paddingRight: 15,
            paddingTop: 20,
            paddingBottom: 20,
          }}
        >
          {tabSections?.map((section, index) => {
            return drawerSection(section, tabSections?.length === index + 1);
          })}
        </div>
      );
    };

    return {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text={tabHeading}
          icon={
            tabIcons ? (
              focus ? (
                <img src={tabIcons[index].focused} />
              ) : (
                <img src={tabIcons[index].icon} />
              )
            ) : focus ? (
              <img src={SVGS.DetailsGreen} />
            ) : (
              <img src={SVGS.Details} />
            )
          }
        />
      ),
      tabView: drawerForm(tabSections),
    };
  });

  return { tabs };
};
