import { Box, Step, StepLabel, Stepper, StepConnector } from "@mui/material";
import { themes } from "../../styles/theme";
import styled from "styled-components";

// Interfaces for Step and Stepper Props
interface CustomStepIconProps {
  completed?: boolean;
  index: number;
  stepSize:string;
}

interface StepType {
  label: string;
  value: number;
  date?: string;
  stepSize:string ;
}

interface StepperProps {
  
  activeStep: number;

}


const steps = [
  { label: 'Order Recived', value: 1,stepSize:"large"},
  { label: 'Order  Confirmation', value: 2,stepSize:"large" },
  { label: 'Dispatch', value: 3 ,stepSize:"large"},
  { label: 'Delivery', value: 3 ,stepSize:"large"},
];


const OrderTrackingStepper = ({ activeStep }: StepperProps) => {
  // Custom step icon with size variations based on the step
  const CustomStepIcon = ({ completed,stepSize }: CustomStepIconProps) => {
 
    return <StyledStepIcon completed={completed} size={stepSize}></StyledStepIcon>;
  };

  return (
    <StyledBox>
      <Stepper activeStep={activeStep} connector={<StyledStepConnector />}>
        {steps.map((step, index) => (
          <Step key={index}>
            <StyledStepLabel
              StepIconComponent={(props) => <CustomStepIcon 
                 {...props}
                 index={index}  stepSize={step.stepSize}/>}
            >
             
                <>
                  <p>{step?.label}</p>

                </>
            
            </StyledStepLabel>
          </Step>
        ))}
      </Stepper>
    </StyledBox>
  );
};

export default OrderTrackingStepper;

// Styled Components

// Styled Box for the stepper container
const StyledBox = styled(Box)`
 
  background-color: ${(props) => props.theme.colors.primary};
  height: 13vh;
  margin: 10px;
  border-radius: 8px;
  padding: 0px 50px; // Adjusted padding
`;

// Styled StepLabel
const StyledStepLabel = styled(StepLabel)`
  padding: 18px 30px;
  display:flex;
   flex-direction: column;
  p {
    padding: 0;
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    text-align: center;
  }
`;

// Styled StepIcon for different sizes and custom colors
const StyledStepIcon = styled.div<{ completed?: boolean; size: string }>`
  background-color: ${({ completed,size,theme }:any) =>
    completed
      ? `${(theme.colors.background)}`
      : `${(theme.colors.background)}`};
  color: white;
  border-radius: 50%;
  width: ${({ size }:any) => (size === 'large' ? '30px' : '18px')}; // Dynamic size based on step
  height: ${({ size }:any) => (size === 'large' ? '30px' : '18px')};
  border: 3px solid #D9D8D8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ size }:any) => (size === 'large' ? '16px' : '12px')}; // Larger font for large steps
`;

// Styled StepConnector for the line between steps
const StyledStepConnector = styled(StepConnector)`
  &.MuiStepConnector-line {
    border-color: ${(props) => props.theme.colors.secondaryBackground};
  }

  &.MuiStepConnector-active .MuiStepConnector-line {
    border-color: ${(props) => props.theme.colors.primary}; // Change line color when active
  }

  &.MuiStepConnector-completed .MuiStepConnector-line {
    border-color: ${(props) => props.theme.colors.background}; // Completed line color
  }
`;

