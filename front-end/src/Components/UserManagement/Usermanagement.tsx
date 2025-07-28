import React, { useEffect } from "react";
import styled from "styled-components";
import { useUserManagementStore } from "../../store/user.store";
import { useNavigate } from "react-router-dom";
import { Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import DataTable, { Column } from "../Table/Table";

const Container = styled.div`
  margin-top:30px;
  margin-left:20px;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 17px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding:0 10px;
  margin-left:100px;
`;

const Title = styled.h2`
  margin: 0;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  letter-spacing: 0px;
  color: #333;
`;

const AddButton = styled.button`
  padding: 8px 16px;
  background-color: #0973BA;
  color: white;
  border: none;
  border-radius: 8.13px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
  margin-right: 10px
`;

const StatusActive = styled.span`
  color: #4CAF50;
  font-weight: 500;
`;

const StatusInactive = styled.span`
  color: #f44336;
  font-weight: 500;
`;

const ViewButton = styled.button`
  padding: 5px 10px;
  background-color: #2196F3;
  color: white;
  border: none;
  border-radius: 17px;
  cursor: pointer;
  font-size: 13px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0b7dda;
  }
`;

const LoadingText = styled.p`
  color: #666;
`;

const ErrorText = styled.p`
  color: #f44336;
`;

const StyledTag = styled(Chip)<{ active?: boolean }>`
  && {
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 500;
    color: ${({ active }) => active ? '#09BA09' : '#D12222'};
    background-color:#FFFFFF;
  }
`;

const TagDiv = styled.div`
  display: flex;
  justify-content: center;
`;

const TableWrapper = styled.div`
  background-color: ${(props) => props.theme.colors.primary};
  border-radius: 17px;
  
  .MuiTableRow-root {
    height: 5px; 
  }
  
  .MuiTableCell-root {
    padding: 17px; 
  }
    .MuiTableHead-root {
    background-color: #FFFFFF;
    
    .MuiTableCell-root {
      background-color: #FFFFFF;
      font-weight: 600; /* Make header text bold */
    }
  }
`;

const ViewLink = styled.span`
  color: #1782F9;
  text-decoration: underline;
  cursor: pointer;
`;

const NameText = styled.span`
  font-weight: 500;
  font-family: 'Poppins', sans-serif;
`;

const UserManagement: React.FC = () => {
  const { users, loading, error, actions } = useUserManagementStore();
  const { fetchUsers } = actions;
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleAddUser = () => {
    navigate("/add-user");
  };

  const handleViewDetails = (userId: string) => {
    navigate(`/user-details/${userId}`);
  };

  const columns: Column<any>[] = [
    {
      id: "name",
      label: 'Name',
      visible: true,
      align: "center",
      render: (user) => (
        <NameText>
          {user.firstName} {user.lastName || ""}
        </NameText>
      )
    },
    {
      id: "role",
      label: 'Role',
      visible: true,
      align: "center",
      render: (user) => user.role?.name
    },
    {
      id: "email",
      label: 'Email ID',
      visible: true,
      align: "center"
    },
    {
      id: "status",
      label: "Status",
      visible: true,
      align: "center",
      render: (user) => (
         <div>
      <StyledTag 
        label={user.active ? "Active" : "Inactive"} 
        active={user.active} 
      />
    </div>
      )
    },
    {
      label: "Action",
      visible: true,
      align: "center",
      render: (user) => (
        <center>
          <Link to={`/user-details/${user.id}`} style={{ textDecoration: 'none',color:'#1782F9' }}>
            <ViewLink onClick={() => handleViewDetails(user.id)}>
              View
            </ViewLink>
          </Link>
        </center>
      )
    }
  ];

  return (
    <Container>
      <Header>
        <Title>User List</Title>
        <AddButton onClick={handleAddUser}>+ Add User</AddButton>
      </Header>

      {loading && <LoadingText>Loading users...</LoadingText>}
      {error && <ErrorText>{error}</ErrorText>}

      <TableWrapper>
        {users.length > 0 ? (
          <DataTable
            columns={columns} 
            data={users} 
            rowsPerPage={10} 
          />
        ) : (
          <p>No users available</p>
        )}
      </TableWrapper>
    </Container>
  );
};

export default UserManagement;