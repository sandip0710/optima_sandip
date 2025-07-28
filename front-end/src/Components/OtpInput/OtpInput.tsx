
import React, { useRef} from 'react';
import styled from 'styled-components';
import { themes } from '../../styles/theme';

interface OtpInputProps {
    otp:string[],
    setOtp:React.Dispatch<React.SetStateAction<string[]>>
}

const OtpInput:React.FC<OtpInputProps> = ({otp,setOtp}) => {
    
    const inputRefs = useRef<(HTMLInputElement | null)[]>([])
    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        if (value.length > 1 ){
            return
        }
        const newOtp = [...otp]
        newOtp[index] = value
        setOtp(newOtp)
        if (index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1]?.focus()
        }
    }
    
    const handleClear = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && index > 0 && !otp[index]){
              inputRefs.current[index-1]?.focus()
        }
    }
    
    return (
        <OtpInputWrapper>
            <p>OTP</p>
            <InputContainer>
                {[...Array(6)].map((_, index) => (
                    <Input key={index} type="text"
                        onChange={(e) => handleChange(index, e)}
                        ref={(element) => inputRefs.current[index] = element}
                        maxLength={1}
                        onKeyDown={(e) => handleClear(index, e)}
                    />
                ))}
            </InputContainer>
            <ResendLink >Resend OTP</ResendLink>
        </OtpInputWrapper>
    )
}

export default OtpInput
const OtpInputWrapper = styled.div`
    display: flex;
    flex-direction: column;  
    justify-content: space-between;
    width:100%;
    p {
    padding:5px;
    margin:0;
    font-family: ${(props) => props.theme.fontFamily};
    }
`;

const InputContainer = styled.div`
    display: flex;
    justify-content: space-between; 
`;

const Input = styled.input`
    width: 55px;
    height: 55px;
    border:2px solid${(props) => props.theme.colors.border};
    font-size: 24px; 
    text-align: center;
    margin: 0 5px;
    outline: none;
    transition: border-color 0.3s;
`;

const ResendLink = styled.button`
    display: flex;
    justify-content: flex-end; 
    align-items: center;
    background-color: transparent;
    border: none;
    color: ${(props) => props.theme.colors.subText}; 
    font-weight: bold;
    text-decoration: underline;
    cursor: pointer;
    padding:10px 0px;
`;