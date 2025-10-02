
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Typography } from '@mui/material'
import { toggleView, setFeedbackOpen } from '../store/uiSlice.js';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';



function Header() {
    const dispatch = useDispatch();
    const viewTypes = useSelector((state) => state.ui.viewType);
    return (
        <Box className= "p-4 border-r w-64 min-h-screen flex flex-col gap-4">
            <Typography variant='h5' >Hi Reader</Typography>
            <Box>
           <Button varient="outlined"
                sx={{ mr: 2 }}
                onClick={() => {
                    dispatch(
                        toggleView()
                    )
                }}
                startIcon={viewTypes === 'grid' ? <ViewListIcon /> : <ViewModuleIcon />}>
                View Toggle ({ viewTypes })
            </Button>
            <Button varient='contained'
            color='primary'
            onClick={()=>{
                dispatch(
                    setFeedbackOpen(true)
                )
            }}>
            we are Listening
            </Button>

            </Box>
        </Box>
    )
}

export default Header
