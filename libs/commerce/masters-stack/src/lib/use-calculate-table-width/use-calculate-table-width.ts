import { useState, useCallback } from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface UseCalculateTableWidth {
  countResult : string
}

export function useCalculateTableWidth( defaultColumnObject, actionColumns, additionalColumns, columns ): UseCalculateTableWidth {

  const filteredColumnKeys = columns.map(item => item.id)

  let count = 0;
  defaultColumnObject.forEach(item => {
    if(filteredColumnKeys.includes(item[0]) ){
      count = count + Number(item[1].width)
    }
  })
  actionColumns.forEach(item => {
    if(filteredColumnKeys.includes(item.key)){
      count = count + Number(item.width)

    }
  } )

  additionalColumns.forEach(item => {
    if(filteredColumnKeys.includes(item.key)){
      count += 150
    }
  } )
 

  count  += 200

  const countResult = `${count}px`
 
  return { countResult };
}

export default useCalculateTableWidth;
