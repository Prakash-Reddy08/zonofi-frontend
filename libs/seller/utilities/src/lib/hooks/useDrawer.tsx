import React, { useContext } from 'react';
import { DrawerTab, SVGS, TabBarItem } from '@zonofi/commerce-design-system';
import {
  DrawerConfigValues,
  DrawerKey,
  DrawerBlock,
  colors,
  DrawerSection,
  ThemeContext,
} from '@zonofi/shared';
import { TextField } from '@mui/material';

interface useDrawerProps {
  drawerConfig: Record<any, DrawerConfigValues>;
}

interface TextInputProps {
  label: string;
  name: string;
  value: string;
  required?: boolean;
}

export const useDrawer = ({ drawerConfig }: useDrawerProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const tabs = Object.keys(drawerConfig)?.map((key) => {
    const tabKey = key as DrawerKey;
    const tabDetails = drawerConfig[tabKey];
    const tabHeading = tabDetails?.tabName;
    const tabSections = tabDetails?.sections;

    const textInput = ({
      label,
      name,
      value,
      required = false,
    }: TextInputProps) => {
      return (
        <TextField
          variant="outlined"
          inputProps={{ style: { fontSize: 13 } }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          label={label}
          name={name}
          value={value}
          id={name}
          key={name}
          required={required}
          //   onChange={(e) => onChangeText(e, name)}
          style={{
            flex: 1,
            marginLeft: 5,
            marginRight: 5,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        />
      );
    };

    const drawerBlock = (block: DrawerBlock) => {
      return (
        <div
          id="drawerBlock"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'row',
            marginBottom: 15,
          }}
        >
          {block?.inputs?.map((input) => {
            return textInput({
              name: input?.name,
              label: input?.label,
              value: '',
              required: input?.required,
            });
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
              marginBottom: 25,
              marginLeft: 5,
              ...theme.fontConfig.bold,
            }}
          >
            {section?.sectionName}
          </p>

          {section?.blocks?.map((block) => {
            return drawerBlock(block);
          })}
        </div>
      );
    };

    const drawerForm = (tabSections: DrawerSection[]) => {
      return (
        <div
          id="drawerFormRoot"
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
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
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: drawerForm(tabSections),
    };
  });

  return { tabs };
};
