import { Box, Step, StepLabel, Stepper, StepConnector } from "@mui/material";
import styled from "styled-components";
import CheckIcon from '@mui/icons-material/Check';

// Interfaces for Step and Stepper Props
interface CustomStepIconProps {
  completed?: boolean;
  index: number;
  stepSize: string;
}

interface StepType {
  label: string;
  value: number;
  date?: string;
  stepSize: string;
}

interface StepperProps {
  activeStep: number;
}

const steps = [
  { label: 'Order Placed', value: 1, stepSize: "large" },
  { label: 'Order Confirmed', value: 2, stepSize: "large" },
  { label: 'Dispatch Requested(DO)', value: 3, stepSize: "small" },
  { label: 'Dispatch Scheduled', value: 4, stepSize: "small" },
  { label: 'Loading', value: 5, stepSize: "small" },
  { label: 'Invoicing', value: 6, stepSize: "small" },
  { label: 'Dispatch', value: 7, stepSize: "large" },
  { label: 'Delivery', value: 8, stepSize: "large" }
];

const OrderVerificationStepper = ({ activeStep }: StepperProps) => {
  // Custom step icon with size variations based on the step
  const CustomStepIcon = ({ completed, stepSize}: CustomStepIconProps) => {
    return <StyledStepIcon completed={completed} size={stepSize} smallStep={stepSize==='small'}>
      <CheckIcon className="check-icon" />
    </StyledStepIcon>;
  };

  return (
    <StyledBox>
      <Stepper activeStep={activeStep} alternativeLabel connector={<StyledStepConnector />}>
        {steps.map((step, index) => (
          <Step key={index}>
            <StyledStepLabel
              StepIconComponent={(props) =>
                <CustomStepIcon {...props} index={index} stepSize={step.stepSize} />}
            >
              <p>{step?.label}</p>
            </StyledStepLabel>
          </Step>
        ))}
      </Stepper>
    </StyledBox>
  );
};

export default OrderVerificationStepper;

// Styled Components

const StyledBox = styled(Box)`
  display: flex;
  justify-content:center;
  align-items: center;
  overflow: visible; 
  background-color: ${(props) => props.theme.colors.primary};
  padding: 5px 10px;
  margin: 10px;
  width:auto;
  border-radius: 8px;
  z-index: 1; 
`;

const StyledStepLabel = styled(StepLabel)`
  padding: 17px 28px;
  display: flex;
  flex-direction: column; 
  justify-content: center;
  align-items: center;
  text-align: center; 

  p {
    display: inline-block;
    margin: 0px; 
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap; 
    overflow: hidden;
    text-overflow: ellipsis; 
  }
`;

const StyledStepIcon = styled.div<{ completed?: boolean; smallStep?: boolean; size: string }>`
  background-color: ${({ completed, smallStep, theme }: any) =>
    completed
      ? smallStep
        ? `${theme.colors.background2}`
        : `${theme.colors.background}` 
      : `${theme.colors.secondaryBackground}`};
  color: white;
  border-radius: 50%;
  width: ${({ size }: any) => (size === "large" ? "32px" : "19px")};
  height: ${({ size }: any) => (size === "large" ? "32px" : "19px")};
border: ${({ completed, smallStep, theme }: any) =>
  smallStep
    ? completed
      ? `3px solid ${theme.colors.background}`
      : `3px solid ${theme.colors.lightBorder}`
    : completed
    ? `3px solid ${theme.colors.background}` 
    : `3px solid ${theme.colors.lightBorder}` 
};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ size }: any) => (size === "large" ? "16px" : "12px")};
  z-index: 3;
  .check-icon {
    font-weight: 500;
    display: ${({ completed,smallStep }: any) => (completed && !smallStep ? "block" : "none")};
    color: white;
    font-size: ${({ size }: any) => (size === "large" ? "16px" : "12px")};
  }
`;


const StyledStepConnector = styled(StepConnector)(({ theme }) => ({
  [`&.MuiStepConnector-alternativeLabel`]: {
    width: '100%',
    position: 'relative',  
    top: '33px',  
    height: '4px',
    marginLeft: '-40px',
    zIndex: 0,  
  },
  [`& .MuiStepConnector-line`]: {
    borderWidth: '1px', 
    borderStyle: 'solid',
    borderColor: theme.colors?.lightBorder
  },

  [`&.Mui-active .MuiStepConnector-line`]: {
    borderColor: theme.colors?.background
  },

  [`&.Mui-completed .MuiStepConnector-line`]: {
    borderColor: theme.colors?.background
  },
 
}));
