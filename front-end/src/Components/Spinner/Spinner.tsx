import CircularProgress from '@mui/material/CircularProgress';
import styled from 'styled-components';
import { themes } from '../../styles/theme';


const Loader = () => {
    return (
        <SpinnerOverlay>
            <StyledCircularProgress size={60} />
        </SpinnerOverlay>
    );
};

export default Loader

const SpinnerOverlay = styled.div`
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background-color: 'rgba(255, 255, 255, 0.7)',
    display: 'flex',
    justify-content: 'center',
    align-items: 'center',
    z-index: 1000,
`
const StyledCircularProgress = styled(CircularProgress)`
  &&{
    position: absolute;
    top: 50%;
    color:${(props) => props.theme.colors.background};
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
  }
`