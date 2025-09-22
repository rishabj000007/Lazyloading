import { Box, Button, Card, CardContent, Paper, Typography } from '@mui/material'
import React from 'react'
import { increment,decrement } from './Features/Createcountslic'
import { useSelector, useDispatch } from 'react-redux'

function Cardcounter({id,value}) {
  const dispatch=useDispatch()
  return (
    <>
    {/* <Box
    sx={{
        height:'100vh',
        minwidth:'100vw',
        display:'flex',
        justifyContent:'center',
        alignItems:'center'
    }}
    > */}
    <Paper elevation={5}>
      <Card sx={{
        height:60,
        minWidth:300
        }}>
    <CardContent>
        <Box sx={{
            display:'flex',
            justifyContent:"space-between"
        }}>
        <Button variant='contained' onClick={()=>dispatch(increment(id))}>
            +
        </Button>
        <Typography>
        {value}
        </Typography>
        <Button variant='contained' onClick={()=>dispatch(decrement(id))}>
           -
        </Button>
        </Box>
    </CardContent>
      </Card>
      </Paper>
        {/* </Box> */}
    </>
  )
}

export default Cardcounter
