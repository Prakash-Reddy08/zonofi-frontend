import Icon from 'react-native-easy-icon';
import React, { useContext } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { List } from 'react-native-paper';
import { ThemeContext, colors } from '@zonofi/shared';
import './order-smart-filter-accordian.scss'
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface AccordionProps {
    list: {
        title: any;
        type: string;
        icon?: React.ReactNode;
        contents: React.ReactNode;
        onPress?: () => {};
    }[];
}

export const OrderSmartFilterAccordion: React.FC<AccordionProps> = ({ list }) => {
    const [expandedId, setExpandedId] = React.useState('');
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
    return (
        <div className='accordion-container'>
            <div className='accordion-list'>
                {list?.map((item, index) => (
                    <React.Fragment key={index}>
                        {item.type === 'stringinput' && (
                            <div className="accordion-group">
                                <div className="accordion-item">
                                    <div className="accordion-title"
                                        id={item.title}
                                        style={{
                                            backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : theme.primary,
                                            color: theme.text.primary,
                                            fontFamily: theme.fontConfig.bold.fontFamily
                                        }}
                                        // titleStyle={[
                                        //     styles.titleStyle,
                                        //     {
                                        //         color: theme.text.primary,
                                        //         fontFamily: theme.fontConfig.bold.fontFamily,
                                        //     },
                                        // ]}
                                        // style={{
                                        //     backgroundColor: theme.enableEdit
                                        //         ? 'rgb(52, 53, 62)'
                                        //         : theme.primary,
                                        //     padding: 0,
                                        // }}
                                        // right={() => (
                                        //   <Icon
                                        //     type="font-awesome"
                                        //     name={
                                        //       defaultOpenIndex === index.toString() ? 'caret-up' : 'caret-down'
                                        //     }
                                        //     color={colors.manatee}
                                        //     size={30}
                                        //   />
                                        // )}
                                        onClick={item.onPress}
                                    >
                                        <div className='accordion-title-content'>
                                            {item.icon}
                                            {item.title}
                                        </div>
                                    </div>
                                    <div className='accordion-content'
                                        style={{
                                            backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : theme.primary
                                        }}
                                    >
                                        {item.contents}
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* {item.type === 'listinput' && (
                            <List.AccordionGroup
                                expandedId={expandedId}
                                onAccordionPress={(id) =>
                                    setExpandedId(
                                        expandedId === id.toString() ? '' : id.toString()
                                    )
                                }
                            >
                                <ScrollView>
                                    <List.Accordion
                                        id={index.toString()}
                                        title={
                                            <View
                                                style={{
                                                    flexDirection: 'row',
                                                    width: '100%',
                                                }}
                                            >
                                                {item.icon}
                                                {item.title === 'status ' ? 'Status' : item.title}
                                            </View>
                                        }
                                        titleStyle={[
                                            styles.titleStyle,
                                            {
                                                color:
                                                    expandedId === index.toString()
                                                        ? theme.filter.highlight
                                                        : theme.text.primary,
                                                fontFamily: theme.fontConfig.bold.fontFamily,
                                                width: '100%',
                                            },
                                        ]}
                                        style={{
                                            backgroundColor:
                                                expandedId === index.toString()
                                                    ? theme.enableEdit
                                                        ? 'rgb(52, 53, 62)'
                                                        : theme.primary
                                                    : theme.filter.header,
                                            padding: 0,
                                        }}
                                        right={() => (
                                            <Icon
                                                type="font-awesome"
                                                name={
                                                    expandedId === index.toString()
                                                        ? 'caret-up'
                                                        : 'caret-down'
                                                }
                                                color={colors.manatee.color}
                                                size={18}
                                            />
                                        )}
                                        onPress={item.onPress}
                                    >
                                        <View
                                            style={[
                                                styles.container,
                                                {
                                                    backgroundColor:
                                                        expandedId === index.toString() && theme.enableEdit
                                                            ? 'rgb(52, 53, 62)'
                                                            : theme.primary,
                                                },
                                            ]}
                                        >
                                            {item.contents}
                                        </View>
                                    </List.Accordion>
                                </ScrollView>
                            </List.AccordionGroup>
                        )} */}

                        {item.type === 'listinput' && (
                            <Accordion
                                expanded={expandedId === index.toString()}
                                onChange={() =>
                                    setExpandedId(
                                        expandedId === index.toString() ? '' : index.toString()
                                    )
                                }
                                sx={{
                                    margin: '0 8px', // Remove margin
                                    boxShadow: 'none',
                                    '&.Mui-expanded': {
                                        margin: '0 8px', // Remove margin when expanded
                                        boxShadow: 'none',
                                    },
                                }}
                                style={{
                                    backgroundColor:
                                        expandedId === index.toString()
                                            ? theme.enableEdit
                                                ? 'rgb(52, 53, 62)'
                                                : theme.primary
                                            : theme.filter.header,
                                }}
                            >
                                <AccordionSummary
                                    sx={{
                                        margin: 0,
                                        padding: 0,
                                        minHeight: 'unset', // Prevent default minimum height
                                        '&.Mui-expanded': {
                                            minHeight: 'unset', // Remove height when expanded
                                        },
                                        '.MuiAccordionSummary-content': {
                                            marginTop: '8px',
                                            marginBottom: '8px',
                                            padding: 0,
                                            '&.Mui-expanded': {
                                                marginTop: '8px',
                                                marginBottom: '8px',
                                                padding: 0, // Remove padding when expanded
                                            },
                                        },
                                    }}
                                // expandIcon={
                                //     expandedId === index.toString() ? (
                                //         <FaCaretUp color="gray" size={18} />
                                //     ) : (
                                //         <FaCaretDown color="gray" size={18} />
                                //     )
                                // }
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'row',
                                            width: '100%',
                                            alignItems: 'center',
                                        }}
                                    >
                                        {item.icon}
                                        <span
                                            style={{
                                                fontFamily: theme.fontConfig.bold.fontFamily,
                                                color: expandedId === index.toString()
                                                    ? theme.filter.highlight
                                                    : theme.text.primary,
                                                width: '100%',
                                                fontSize: 14,
                                            }}
                                        >
                                            {item.title === 'status ' ? 'Status' : item.title}
                                        </span>
                                    </div>
                                </AccordionSummary>

                                <AccordionDetails
                                    sx={{
                                        padding: 0, // Remove padding
                                        margin: 0, // Remove margin
                                        backgroundColor:
                                            expandedId === index.toString() && theme.enableEdit
                                                ? 'rgb(52, 53, 62)'
                                                : theme.primary,
                                    }}
                                >
                                    <div style={{ padding: '0 8px 8px' }}>
                                        {item.contents}
                                    </div>
                                </AccordionDetails>
                            </Accordion>
                        )
                        }
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    titleStyle: {
        fontSize: 14,
        // fontFamily: 'Fira Sans',
        // fontWeight: '600',
    },
});
