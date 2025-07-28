import React, { forwardRef, useImperativeHandle, useState } from 'react';
import styled from 'styled-components';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';

type DatePickerMode = 'single' | 'range';

interface RangeDatePickerProps<T> {
  data: T[];
  filterData: (filteredData: T[]) => void;
  dateKeys: string[];
  mode?: DatePickerMode; //optional for single and range datePicker
  placeHolder?: string; //optional for the different placeholders
}

//mode and placeHolder is optional
//if need to use single datepicker then pass the mode as single or the default will be range picker
//if placeHolder should be different then pass it or the default value will be set


const DatePicker = forwardRef(<T extends object>({ data, filterData, dateKeys, mode = 'range', placeHolder = 'Select Date' }: RangeDatePickerProps<T>, ref: React.Ref<{ reset: () => void }>) => {

  const [selectedStartDate, setSelectedStartDate] = useState<Dayjs | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Dayjs | null>(null);

  const handleDateChange = (startDate: Dayjs | null, endDate: Dayjs | null) => {
    setSelectedStartDate(startDate);
    setSelectedEndDate(endDate);

    const dayjsStartDate = startDate ? dayjs(startDate) : null;
    const dayjsEndDate = endDate ? dayjs(endDate) : null;

    const filteredData = data.filter((item: any) => {
      // check if any of the date keys match the selected date range
      return dateKeys.some((key) => {
        const itemDate = dayjs(item[key]);

        if (!itemDate.isValid()) return true;
        if (mode === 'range' && dayjsStartDate && dayjsEndDate) {
          const isAfterStart = itemDate.isAfter(dayjsStartDate, 'day') || itemDate.isSame(dayjsStartDate, 'day');
          const isBeforeEnd = itemDate.isBefore(dayjsEndDate, 'day') || itemDate.isSame(dayjsEndDate, 'day');
          return isAfterStart && isBeforeEnd;
        }
        if (mode === 'single' && dayjsStartDate) {
          return itemDate.isSame(dayjsStartDate, 'day');
        }

        return true
      });
    });
    filterData(filteredData)
  }
  useImperativeHandle(ref, () => ({
    reset: () => {
      setSelectedStartDate(null)
      setSelectedEndDate(null)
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