import React, { useEffect, useState } from "react";
import styled from "styled-components";
import {useNavigate} from "react-router-dom";
import { useUserActions, useRoles, useUserLoading, useUserError } from "../../../store/user.store";

interface Role {
  id: string;
  name: string;
}

const AddUser: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    roleId: ""
  });

  const [errors, setErrors] = useState({
    firstName: false,
    email: false,
    roleId: false,
  });

  const { fetchRoles, createUserAction } = useUserActions();
  const roles = useRoles();
  const loading = useUserLoading();
  const error = useUserError();

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {
      firstName: formData.firstName.trim() === "",
      email: formData.email.trim() === "",
      roleId: formData.roleId === "",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).includes(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createUserAction(formData as any);
      alert("User created successfully!");
      navigate("/UserManagement")
      setFormData({ firstName: "", lastName: "", email: "", roleId: "" });
    } catch (err) {
      console.error("Error creating user:", err);
      alert("Failed to create user");
    }
  };

  return (
    <FormContainer>
      <FormTitle>Add New User</FormTitle>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <StyledForm onSubmit={handleSubmit}>
        <FormRow>
          <FormGroup style={{ flex: 1, marginLeft: '30px' }}>
            <Label>
              First Name<Required>*</Required>
            </Label>
            <StyledInput
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
              placeholder="Enter Name"
            />
            {errors.firstName && <FieldError>This field is required</FieldError>}
          </FormGroup>

          <FormGroup style={{ flex: 1 ,marginRight: '200px'}}>
            <Label>Last Name</Label>
            <StyledInput
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter Name"
            />
          </FormGroup>
        </FormRow>

        <FormRow>
          <FormGroup style={{ flex: 1, marginLeft: '30px',marginTop:'30px' }}>
            <Label>
              Role<Required>*</Required>
            </Label>
            <SelectWrapper>
              <StyledSelect
              name="roleId"
              value={formData.roleId}
              onChange={handleChange}
              error={errors.roleId}
            >
              <option value="">Select Role</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </StyledSelect>
            {errors.roleId && <FieldError>This field is required</FieldError>}
            </SelectWrapper>
          </FormGroup>

          <FormGroup style={{ flex: 1,marginRight: '200px',marginTop:'30px' }}>
            <Label>
              Email<Required>*</Required>
            </Label>
            <StyledInput
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="Enter Email ID"
            />
            {errors.email && <FieldError>This field is required</FieldError>}
          </FormGroup>
        </FormRow>

        <ButtonGroup>
        <CancelButton type="button" onClick={() => navigate("/UserManagement")}>Cancel</CancelButton>
          <SubmitButton type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </SubmitButton>
        </ButtonGroup>
      </StyledForm>
    </FormContainer>
  );
};

// Styled Components

const FieldError = styled.div`
  color: #FF4D4F;
  font-size: 12px;
  margin-top: 6px;
  font-family: 'Poppins', sans-serif;
`;

const FormContainer = styled.div`
  width: 1400px;
  height:620px;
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
  gap: 16px;
  width: 100%;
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

const Required = styled.span`
  color: #FF4D4F;
  margin-left: 4px;
`;

const StyledInput = styled.input<{ error?: boolean }>`
  padding: 12px;
  border: 1px solid ${(props) => (props.error ? "#FF4D4F" : "#D9D9D9")};
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: #333;
  width: 452px;
  
  &::placeholder {
    color: #BFBFBF;
  }

  &:focus {
    border-color: #1890FF;
    outline: none;
  }
`;

const StyledSelect = styled.select<{ error?: boolean }>`
  padding: 12px;
  border: 1px solid ${(props) => (props.error ? "#FF4D4F" : "#D9D9D9")};
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: #333;
  background-color: white;
  width: 452px;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 16px;
   position: relative;
  z-index: 1;

  &:focus {
    border-color: #1890FF;
    outline: none;
  }

@-moz-document url-prefix() {
    & {
      text-indent: 0.01px;
      text-overflow: '';
    }
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  display: inline-block;
  width: 452px;
  
  /* This creates the dropdown arrow space without affecting the select */
  &:after {
    content: '';
    position: absolute;
    right: 12px;
    top: 50%;
    width: 16px;
    height: 16px;
    pointer-events: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: center;
  }
`;


const BaseButton = styled.button`
  padding: 8px 16px;
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 33px; /* Adjusted to match the exact spacing between buttons */
  margin-top: 80px;
  margin-left:800px;
  position: relative; /* For absolute positioning of buttons */
`;

const CancelButton = styled(BaseButton)`
  width: 176px;
  height: 52px;
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 8.2px;
  background-color:#5A5A5A;
  color: #FFFFFF;
  border: 1px solid #D9D9D9;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 16px;

  &:hover {
    background-color: #F5F5F5;
  }
`;

const SubmitButton = styled(BaseButton)`
  width: 268px;
  height: 52px;
  position: absolute;
  top: 0;
  left: 209px; /* 176px (cancel width) + 33px (gap) */
  border-radius: 8.2px;
  background-color: #0973BA;
  color: white;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 16px;

  &:hover {
    background-color: #0973BA;
  }

  &:disabled {
    background-color: #D9D9D9;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: #FF4D4F;
  margin-bottom: 16px;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  padding: 8px 12px;
  background-color: #FFF2F0;
  border-radius: 4px;
  border: 1px solid #FFCCC7;
`;

export default AddUser;