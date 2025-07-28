import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react';
import styled from 'styled-components';

type CustomSelectProps<T> = {
  data: T[];
  options: string[];
  filterKey: string;
  value?: string;
  placeholder?: string;
  onChange: (filteredData: T[]) => void;
  customStyle?: React.CSSProperties;
};

const CustomSelect = forwardRef(<T,>({
  data,
  options,
  filterKey,
  value,
  placeholder = 'Select...',
  onChange,
  customStyle,
}: CustomSelectProps<T>, ref: React.Ref<{ reset: () => void }>) => {

  const [selectedValue, setSelectedValue] = useState('');
  const findValue = (item: any, key: string): any => {
    if (!item || typeof item !== 'object') return undefined;
    if (key in item) return item[key];
    if (Array.isArray(item)) {
      for (let field of item) {
        const result = findValue(field, key);
        if (result !== undefined) return result;
      }
    }
    for (let k in item) {
      const result = findValue(item[k], key);
      if (result !== undefined) return result;
    }
    return undefined;
  };

  const handleSelectionChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value;
      setSelectedValue(value);
      if (value === '') {
        onChange(data);
      } else {
        const filteredData = data.filter((item) => {
          const fieldValue = findValue(item, filterKey);
          return String(fieldValue) === String(value);
        });
        onChange(filteredData);
      }
    },
    [data, filterKey, onChange]
  );

  useEffect(() => {
    if (value) {
      setSelectedValue(value);
    }
  }, [value]);

  useImperativeHandle(ref,()=>({
    reset:()=>setSelectedValue("")
  }))

  return (
    <CustomStyledSelect
      value={selectedValue}
      onChange={handleSelectionChange}
      style={customStyle}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options?.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </CustomStyledSelect>
  );
});

export default CustomSelect;
const CustomStyledSelect = styled.select<{ $customStyle?: React.CSSProperties }>`
  ${(props) =>
    props.$customStyle &&
    Object.entries(props.$customStyle)
      .map(([key, value]) => `${key.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`)}: ${value};`)
      .join('\n')}
  width: 150px;
  height: 37px;
  font-weight: 400;
  text-align: center;
  font-size: 16px;
  border-radius: 6px;
  border: 1px solid ${(props) => props.theme.colors.lightBorder};
  background-color: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.subText} !important;

 &&{
 option {
    font-size: 14px;
    height: 40px;
    width: 100%;
    line-height: 10px;
    text-align: center;
    padding: 0px 10px;
    background-color: ${(props) => props.theme.colors.primary} !important;
    color: ${(props) => props.theme.colors.subText} !important;

    &:hover {
      color: ${(props) => props.theme.colors.text} !important;
      background-color: ${(props) => props.theme.colors.primary} !important;
      /* Prevent blue highlighting */
      outline: none;
      -webkit-appearance: none;
      -moz-appearance: none;
    }
  }
 } 

  option:disabled {
    color: ${(props) => props.theme.colors.border};
    background-color: ${(props) => props.theme.colors.mainBackground};
  }
`;