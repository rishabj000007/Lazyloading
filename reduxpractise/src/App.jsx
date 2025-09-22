import React, { Suspense } from 'react'
import  { useState } from 'react'    
// import Cardcounter from './Cardcounter'

import { lazy } from 'react'
import {addcounter} from './Features/Createcountslic'
import { useSelector, useDispatch } from 'react-redux'
import { Box, Button, Typography ,Container} from '@mui/material'
const Cardcounter=lazy(()=>import('./Cardcounter'))

function App() {

  const counters=useSelector((state)=>state.counter.list)
  const dispatch=useDispatch()
 
  return (
    <>
    <Container
      maxWidth="false"               
      disableGutters                
      sx={{
        display: 'flex',
        justifyContent: 'center',   
        pt: 4                       
      }}
    >
   <Box sx={
   {
     display:'flex',
    flexDirection:'column',
    gap:2,
     width: 'fit-content',
   }
   }>
   <Button variant='contained' onClick={()=>dispatch(addcounter())}>
    ADD COUNTER
   </Button>
  <Suspense fallback={<h3>Loading.......</h3>}>

    {counters.map(c => (
      <Cardcounter 
      key={c.id}
      id={c.id}
      value={c.value}
      />
    ))}
    </Suspense>
   </Box>
  </Container>
    </>
  )
}

export default App
