import React, { useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
//Todo
import Popup from 'reactjs-popup';
import checkCircleIcon from '../../Assets/checkCircleIcon.svg';
import circleIcon from '../../Assets/circleIcon.svg';

export function SelectColumnFilter({
  column: { filterValue, setFilter, preFilteredRows, id },
}) {
  const [selectedValue, setSelectedValue] = useState('All');

  const handleSelectOption = (label) => {
    setSelectedValue(label);
    let value = label !== 'All' ? label : undefined;
    setFilter(value);
  };

  const options = useMemo(() => {
    const options = new Set();
    preFilteredRows.forEach((row) => {
      options.add(row.values[id]);
    });
    return [...options.values()];
  }, [id, preFilteredRows]);

  console.log(options.length);
  // UI for Multi-Select box
  return (
    options.length > 1 && (
      <Popup
        trigger={
          <View
            style={{
              borderColor: '#34353e',
              borderWidth: 1,
              width: '60%',
              margin: 'auto',
              marginTop: '3%',
              //@ts-ignore
              color: 'rgb(146, 149, 165)',
              padding: 5,
              borderRadius: 4,
            }}
          >
            <Text
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: 'white',
                fontWeight: 'bold',
              }}
            >
              {selectedValue}
            </Text>
          </View>
        }
      >
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
            width: '11vw',
            backgroundColor: '#34353E',
            padding: 12,
            borderRadius: 10,
          }}
        >
          <TouchableOpacity
            style={{
              marginTop: 16,
            }}
            onPress={() => {
              handleSelectOption('All');
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                flex: 1,
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: 'white',
                }}
              >
                All
              </Text>
              {selectedValue === 'All' ? (
                <View
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 100,
                  }}
                >
                  <img src={checkCircleIcon} />
                </View>
              ) : (
                <img src={circleIcon} />
              )}
            </View>
          </TouchableOpacity>
          {options.map((option, i) => (
            <TouchableOpacity
              key={i}
              style={{
                marginTop: 16,
              }}
              onPress={() => {
                handleSelectOption(option);
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    color: 'white',
                  }}
                >
                  {option}
                </Text>
                {selectedValue === option ? (
                  <View
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 100,
                    }}
                  >
                    <img src={checkCircleIcon} />
                  </View>
                ) : (
                  <img src={circleIcon} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Popup>
    )
  );
}
