import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Avatar } from '../../../../../shared/src/lib/avatar/avatar';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import CustomerCfaDivisionTag from './customer-cfa-division-tag';
import { AnyARecord } from 'dns';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from '@mui/material';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import './customer-cfa-division.scss';

const DivisionComponent = (props: {
  index: number;
  setShowDivisions: (index: number) => void;
  showDivisions: number;
  data: any;
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [expanded, setExpanded] = useState(false);
  const [divisions, setDivisions] = useState(props.data.divisions);
  const [viewMore, setViewMore] = useState(false);

  return (
    <div className='details_cfaDivision'>
      <Accordion
        expanded={expanded}
        onChange={() => setExpanded(!expanded)}
        style={{ width: '100%', boxShadow: 'none', border: '1px solid #ddd' }}
      >
        <AccordionSummary
          expandIcon={expanded ? <ExpandLess /> : <ExpandMore />}
          aria-controls="panel-content"
          id="panel-header"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <div className='avatar-container' style={{ width: '15%' }}>
            <span
              style={{
                textDecoration: 'none',
                marginRight: 22,
                marginTop: 4,
              }}
            >
              <Avatar
                title={props.data.name}
                cfa={true}
                profileUrl={''}
                size={52}
              />
            </span>
          </div>
          <div className='details-container' style={{ width: '85%' }}>
            <div className='cfaDetails'>
              <span className='name'>{props.data.name}</span>
              <span className='cfaCode'>#{props.data.cfaCode}</span>
            </div>
          </div>
        </AccordionSummary>

        <AccordionDetails>
          <div
            style={{ overflow: 'scroll', maxHeight: '370px' }}
          >
            {divisions.map(
              (i: {
                name: string | null | undefined;
                code: string | null | undefined;
                isActive: boolean | null | undefined;
              }) => {
                return (
                  <div className='detailsSec'>
                    <span className='name'>{i?.name}</span>
                    <span className='code'>{i?.code}</span>
                    <span className='status'>
                      {<CustomerCfaDivisionTag isActive={i.isActive} />}
                    </span>
                  </div>
                );
              }
            )}
          </div>
          

        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export default DivisionComponent;
