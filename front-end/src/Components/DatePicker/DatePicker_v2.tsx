import React, { forwardRef, useImperativeHandle, useState } from 'react';
import styled from 'styled-components';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';

type DatePickerMode = 'single' | 'range';

interface RangeDatePickerProps<T> {
  mode?: DatePickerMode;
  placeHolder?: string; 
}



const DatePicker = forwardRef(<T extends object>({ mode = 'range',
   placeHolder = 'Select Date',
  setSelectedStartDate,
  setSelectedEndDate,
  }:any, 
   ref: React.Ref<{ reset: () => void }>) => {

  const [selectedStartDate, setSelectedinnerStartDate] = useState<Dayjs | null>(null);
  const [selectedEndDate, setSelectedinnerEndDate] = useState<Dayjs | null>(null);

  const handleDateChange = (startDate: Dayjs | null, endDate: Dayjs | null) => {
    setSelectedinnerStartDate(startDate);
    setSelectedStartDate(startDate);
    setSelectedinnerEndDate(endDate);
    setSelectedEndDate(endDate);
  }
  
  useImperativeHandle(ref, () => ({
    reset: () => {
      setSelectedinnerStartDate(null);
      setSelectedStartDate(null);
      setSelectedinnerEndDate(null);
      setSelectedEndDate(null);
    }
  }))

  return (
    <Wrapper>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        {mode === 'range' && (
          <DatePickersWrapper>
            <StyledDatePicker
              pickerType="first"
              format="DD-MM-YYYY"
              value={selectedStartDate}
              onChange={(date: any) => handleDateChange(date, selectedEndDate)}
              label="Start Date"
            />
            <StyledDatePicker
              pickerType="second"
              format="DD-MM-YYYY"
              value={selectedEndDate}
              onChange={(date: any) => handleDateChange(selectedStartDate, date)}
              label="End Date"
            />
          </DatePickersWrapper>
        )}
        {mode === 'single' && (
          <StyledDatePicker
            value={selectedStartDate}
            onChange={(date: any) => handleDateChange(date, null)}
            label={placeHolder}
          />
        )}
      </LocalizationProvider>
    </Wrapper>
  );
});

export default DatePicker;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const DatePickersWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content:center;
   gap:px;
`;

const StyledDatePicker = styled(MuiDatePicker) <{ pickerType?: string }>`
  && {
    .MuiOutlinedInput-root {
      background-color: ${(props) => props.theme.colors.primary};
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 12px;
      border-radius: 5px;
      ${(props) =>
    props.pickerType === 'first' &&
    `
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
      `}
      ${(props) =>
    props.pickerType === 'second' &&
    `
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
      `}
    }

      .MuiInputBase-root {
        height: 38px;
        width: 125px;
      }
      .MuiFormLabel-root {
        text-align: center;
        margin-top: -6px;
        font-size: 14px;
        margin-left: -10px;
        width: 100%;
      }
  }
`;