import React, {useState, useEffect, useMemo, useCallback, forwardRef, useImperativeHandle } from "react";
import styled from "styled-components";
import SearchIcon from "@mui/icons-material/Search";

const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer); 
  }, [value, delay]);

  return debouncedValue;
};

interface SearchInputProps<T> {
  value: string;
  onChange: (filteredData: T[]) => void;
  data: T[];
  placeholder?: string;
  style?: {
    container?: React.CSSProperties;
    input?: React.CSSProperties;
  };
}

const SearchInput =forwardRef( <T extends object>({
  value,
  onChange,
  data,
  placeholder = "Search",
  style = {},
}: SearchInputProps<T>,ref: React.Ref<{ reset: () => void }>) => {
  const [searchValue, setSearchValue] = useState(value);

  // use debounced search value
  const debouncedSearchValue = useDebounce(searchValue, 500);

  // dynamically get all keys from the first item of the data (assuming uniform structure)
  const searchKeys = useMemo(
    () => (Array.isArray(data) && data.length > 0 ? Object.keys(data[0]) : []),
    [data]
  );

  // recursive search function for nested properties like array and object
  const recursiveSearch = useCallback(
    (searchText: string, value: any): boolean => {
      if (value == null) return false; 

      // trim the search text and the value being checked to avoid false values or unexpected results
      const trimmedSearchText = searchText.trim().toLowerCase();
      const trimmedValue = typeof value === "string" ? value.trim().toLowerCase() : value;
      if (Array.isArray(value)) {
        return value.some((item) => recursiveSearch(trimmedSearchText, item));
      } else if (typeof value === "object" && value !== null) {
        return Object.values(value).some((subValue) =>
          recursiveSearch(trimmedSearchText, subValue)
        );
      } else if (typeof value === "string") {
        return trimmedValue.includes(trimmedSearchText);
      }
      return false;
    },
    []
  );


  const filterData = useCallback(
    (searchText: string) => {
      if (searchText.trim() === "") {
        onChange(data); // return all data if search is empty
        return;
      }

      const filteredData = data?.filter((item) => {
        return searchKeys.some((key) => {
          const itemValue = item[key];
          return recursiveSearch(searchText, itemValue);
        });
      });

      onChange(filteredData);
    },
    [data, searchKeys, recursiveSearch, onChange]
  );

  // whenever debounced search value changes do filtering
  useEffect(() => {
    filterData(debouncedSearchValue);
  }, [debouncedSearchValue, filterData]);

  useImperativeHandle(ref, () => ({
    reset: () => setSearchValue(""),
  }));

  return (
    <Container style={style.container}>
      <IconWrapper>
        <SearchIcon />
      </IconWrapper>
      <StyledInput
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder={placeholder}
        style={style.input}
      />
    </Container>
  );
});

export default SearchInput;

const Container = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  ${({ style }) => style && { ...style }};
`;

const IconWrapper = styled.div`
  position: absolute;
  left: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.colors.subText};
  font-size: 20px;
`;

const StyledInput = styled.input`
  padding: 8px 18px 8px 36px;
  font-size: 14px;
  border-radius: 4px;
  border: 1px solid ${(props) => props.theme.colors.lightBorder};
  width: 100%;
  height: 38px !important;
  color: ${(props) => props.theme.colors.subText};
  ${({ style }) => style && { ...style }};
`;

