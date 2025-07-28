import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import { useUserManagementStore, useRoles } from "../../../store/user.store";

const UserDetails: React.FC = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { actions, users = [] } = useUserManagementStore();
  const { fetchUsers, updateUserAction, fetchRoles } = actions;

  const roles = useRoles();

  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    roleId: "",
    active: false,
  });

  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingActiveState, setPendingActiveState] = useState<boolean | null>(null);

  const [errors, setErrors] = useState({
    firstName: '',
    email: '',
    roleId: ''
  });

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  useEffect(() => {
    if (!userId || !Array.isArray(users)) return;
    const targetUser = users.find((u) => u && (u.id === userId || u._id === userId));
    if (targetUser) {
      setUserData({
        firstName: targetUser.firstName || "",
        lastName: targetUser.lastName || "",
        email: targetUser.email || "",
        roleId: targetUser.role?.id || "",
        active: targetUser.active || false,
      });
    }
  }, [userId, users]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleStatus = () => {
    setPendingActiveState(!userData.active);
    setShowConfirm(true);
  };

  const confirmActiveChange = (confirm: boolean) => {
    if (confirm && pendingActiveState !== null) {
      setUserData((prev) => ({ ...prev, active: pendingActiveState }));
    }
    setShowConfirm(false);
    setPendingActiveState(null);
  };

  const validateForm = () => {
    const newErrors = {
      firstName: !userData.firstName ? 'First name is required' : '',
      email: !userData.email ? 'Email is required' : '',
      roleId: !userData.roleId ? 'Role is required' : ''
    };
    setErrors(newErrors);
    return !newErrors.firstName && !newErrors.email && !newErrors.roleId;
  };

  const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await updateUserAction(userId, {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        roleId: userData.roleId,
        active: userData.active,
      });

      await fetchUsers();
      navigate("/UserManagement");
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  // ... (previous imports and component logic)

return (
  <FormContainer>
    <FormTitle>Edit User Details</FormTitle>

    <StyledForm>
      <FormRow>
        <FormGroup>
          <Label>First Name*</Label>
          <StyledInput
            name="firstName"
            value={userData.firstName}
            onChange={handleChange}
            placeholder="Enter Name"
            className={errors.firstName ? 'error' : ''}
          />
          {errors.firstName && <ErrorText>{errors.firstName}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <Label>Last Name*</Label>
          <StyledInput
            name="lastName"
            value={userData.lastName}
            onChange={handleChange}
            placeholder="Enter Name"
          />
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label>Email*</Label>
          <StyledInput
            name="email"
            value={userData.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter Email ID"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <ErrorText>{errors.email}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <Label>Role*</Label>
          <SelectWrapper>
            <StyledSelect
              name="roleId"
              value={userData.roleId}
              onChange={handleChange}
              className={errors.roleId ? 'error' : ''}
            >
              <option value="">Select Role</option>
              {roles?.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </StyledSelect>
          </SelectWrapper>
          {errors.roleId && <ErrorText>{errors.roleId}</ErrorText>}
        </FormGroup>
      </FormRow>

      <FormGroup>
        <Label>Status:</Label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ToggleLabelText isActive={userData.active === true} position="left">Activated</ToggleLabelText>
            <SingleToggleSwitch onClick={toggleStatus}>
            <SingleToggleKnob isActive={userData.active} />
            </SingleToggleSwitch>
            <ToggleLabelText isActive={userData.active === false} position="right">Deactivated</ToggleLabelText>
          </div>
      </FormGroup>



      <ButtonGroup>
        <CancelButton type="button" onClick={() => navigate("/UserManagement")}>
          Cancel
        </CancelButton>
        <SubmitButton type="button" onClick={handleUpdate}>
          Save
        </SubmitButton>
      </ButtonGroup>

      {showConfirm && (
  <>
    <Overlay onClick={() => confirmActiveChange(false)}/>
    <ConfirmationDialog>
      <DialogTitle>Confirm {userData.active ? 'Deactivation' : 'Activation'}</DialogTitle>
      <ConfirmationText color={userData.active ? '#F44336' : '#4CAF50'}>
        Are you sure you want to {userData.active ? 'deactivate' : 'activate'} this user?
      </ConfirmationText>
      <ConfirmationButtons>
         <CancelConfirmButton onClick={() => confirmActiveChange(false)}>
          Cancel
        </CancelConfirmButton>
        <ConfirmButton onClick={() => confirmActiveChange(true)}>
          Yes
        </ConfirmButton>
      </ConfirmationButtons>
    </ConfirmationDialog>
  </>
)}
    </StyledForm>
  </FormContainer>
);
}

const DialogTitle = styled.h3`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: #333;
  margin-bottom: 16px;
`;

const ConfirmationText = styled.p<{ color: string }>`
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: ${({ color }) => color};
  margin-bottom: 24px;
`;



const ToggleLabelText = styled.div<{ isActive: boolean; position: 'left' | 'right' }>`
  color: ${({ isActive, position }) => {
    if (position === 'left') {
      return isActive ? '#4CAF50' : '#9E9E9E'; // Green when active, grey otherwise
    }
    if (position === 'right') {
      return isActive ? '#F44336' : '#9E9E9E'; // Red when inactive, grey otherwise
    }
    return '#9E9E9E';
  }};
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  transition: color 0.3s ease;
  min-width: 80px;
  text-align: ${({ position }) => (position === 'left' ? 'right' : 'left')};
`;




const SingleToggleSwitch = styled.div`
  position: relative;
  width: 160px;
  height: 40px;
  background-color: #f5f5f5;
  border-radius: 20px;
  cursor: pointer;
`;

/*const ToggleLabelText = styled.div<{ isActive: boolean; position: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ position }) => position === 'left' ? `left: -70px;` : `right: -85px;`} 
  color: ${({ isActive, position }) =>
    (position === 'left' && isActive) ? '#4CAF50' :
    (position === 'right' && !isActive) ? '#9E9E9E' :
    '#9E9E9E'};
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  transition: color 0.3s ease;
`;*/

const SingleToggleKnob = styled.div<{ isActive: boolean }>`
  position: absolute;
  top: 4px;
  left: ${({ isActive }) => (isActive ? '4px' : 'calc(100% - 36px)')};
  width: 32px;
  height: 32px;
  background-color: ${({ isActive }) => (isActive ? '#4CAF50' : '#F44336')};
  border-radius: 50%;
  transition: all 0.3s ease;
`;


const ToggleSwitch = styled.div`
  display: flex;
  align-items: center;
  margin-top: 8px;
  height: 40px;
  background-color: #f5f5f5;
  border-radius: 20px;
  padding: 2px;
  position: relative;
`;

const ToggleOption = styled.div<{ active: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${({ active }) => (active ? '#4CAF50' : '#9E9E9E')};
  transition: color 0.3s;
`;

const ToggleSlider = styled.div<{ active: boolean }>`
  position: absolute;
  width: 50%;
  height: 36px;
  background-color: white;
  border-radius: 18px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  left: ${({ active }) => (active ? '50%' : '2px')};
  transition: left 0.3s;
`;

const ToggleKnob = styled.div<{ active: boolean }>`
  position: absolute;
  top: 2px;
  left: ${({ active }) => (active ? 'calc(100% - 20px)' : '2px')};
  width: 32px;
  height: 32px;
  background-color: ${({ active }) => (active ? '#4CAF50' : '#F44336')};
  border-radius: 50%;
  transition: all 0.3s;
`;

// Toggle Switch Styled Components
const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 8px;
`;

const ToggleInput = styled.input`
  display: none;
  
  &:checked + label {
    background-color: #E8F5E9;
    
    span:first-child {
      left: 20px;
      color: #4CAF50;
    }
    
    span:last-child {
      left: calc(100% - 38px);
      background-color: #4CAF50;
    }
  }
`;

const ToggleLabel = styled.label<{ active: boolean }>`
  position: relative;
  display: inline-block;
  width: 180px;
  height: 40px;
  background-color: ${({ active }) => (active ? '#E8F5E9' : '#FFEBEE')};
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
`;


const ToggleText = styled.span<{ active: boolean }>`
  position: absolute;
  top: 50%;
  left: ${({ active }) => (active ? '80px' : '80px')};
  right: ${({ active }) => (active ? '80px' : '80px')};
  color: ${({ active }) => (active ? '#4CAF50' : '#F44336')};
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
`;

// ... (keep all your other existing styled components)

// Styled Components
const ToggleButton = styled.button<{ active: boolean }>`
  width: 150px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background-color: ${({ active }) => (active ? '#4CAF50' : '#f44336')};
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 8px;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${({ active }) => (active ? '#43A047' : '#e53935')};
  }
`;

const ErrorText = styled.span`
  color: #f44336;
  font-size: 12px;
  margin-top: 4px;
  font-family: 'Poppins', sans-serif;
`;

const FormContainer = styled.div`
  width: 1400px;
  height: 620px;
  margin: 2rem auto;
  padding: 2rem;
  border-radius: 17px;
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const FormTitle = styled.h2`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 20px;
  color: #333;
  margin-bottom: 24px;
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormRow = styled.div`
  display: flex;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Label = styled.label`
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
`;

const StyledInput = styled.input`
  padding: 12px;
  border: 1px solid ${props => props.className?.includes('error') ? '#f44336' : '#D9D9D9'};
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: #333;
  width: 100%;
  
  &:focus {
    border-color: #1890FF;
    outline: none;
  }
  
  &::placeholder {
    color: #999;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
  
  &:after {
    content: '';
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    pointer-events: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: center;
  }
`;

const StyledSelect = styled.select`
  padding: 12px;
  border: 1px solid ${props => props.className?.includes('error') ? '#f44336' : '#D9D9D9'};
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: #333;
  background-color: white;
  width: 100%;
  appearance: none;

  &:focus {
    border-color: #1890FF;
    outline: none;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 30px;
`;

const BaseButton = styled.button`
  padding: 12px 24px;
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
`;

const CancelButton = styled(BaseButton)`
  background-color: #5A5A5A;
  color: #FFFFFF;
  border: 1px solid #D9D9D9;

  &:hover {
    background-color: #6A6A6A;
  }
`;

const SubmitButton = styled(BaseButton)`
  background-color: #0973BA;
  color: white;
  border: none;

  &:hover {
    background-color: #0864A2;
  }
`;

const ConfirmationDialog = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 20px;
  border: 1px solid #D9D9D9;
  background: #ffffff;
  border-radius: 8px;
  width: 452px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
`;


const ConfirmationButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

const ConfirmButton = styled.button`
  padding: 8px 16px;
  background-color: #0973BA;
  color: white;
  border: none;
  border-radius: 4px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
`;

const CancelConfirmButton = styled.button`
  padding: 8px 16px;
  background-color: #5A5A5A;
  color: white;
  border: none;
  border-radius: 4px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
`;

export default UserDetails;