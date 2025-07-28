import { Pagination } from "@mui/material";
import styled from "styled-components";
import { themes } from "../../styles/theme";

interface PaginationComponentProps {
  count: number; 
  page: number; 
  onChange: (event: React.ChangeEvent<unknown>, value: number) => void; 
}

const PaginationComponent: React.FC<PaginationComponentProps> = ({ count, page, onChange }) => {
  return (
    <PaginationWrapper>
      <StyledPagination
        count={count}
        page={page}
        onChange={onChange}
        color="primary"
        shape="rounded"
      />
    </PaginationWrapper>
  );
};

export default PaginationComponent;

const PaginationWrapper = styled.div`
  display: flex;
  justify-content: end; 
  padding: 10px;
  margin-top: 20px;
`;

const StyledPagination = styled(Pagination)`
  & .MuiPaginationItem-root {
    background-color: ${(props) => props.theme.colors.lightBorder};
    color: ${(props) => props.theme.colors.text};
    font-weight: bold;
    margin: 0 5px;

    &.Mui-selected {
      background-color: ${(props) => props.theme.colors.background};
      color: ${(props) => props.theme.colors.primary};
    }
      &:hover {
      background-color: ${(props) => props.theme.colors.border} !important; 
      color:${(props)=>props.theme.colors.primary};
    }
  }
`;
