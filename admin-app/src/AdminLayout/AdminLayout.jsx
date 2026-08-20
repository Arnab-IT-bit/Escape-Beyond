import { Box, styled } from '@mui/material'
import React from 'react'
import Sidebar from '../component/Sidebar'
import Navbar from '../component/Navbar'
import { Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <AdminLayoutWrapper>
        <Box className = 'main-box'>
        <Sidebar/>
        <Box className = 'main-content'>
            <Navbar/>
            <Box className = 'outlet-box'>
                <Outlet/>
            </Box>
        </Box>
    </Box>
    </AdminLayoutWrapper>
  )
}
const AdminLayoutWrapper = styled(Box)`
height: 100vh;
overflow: hidden;
    .main-box{
        display: flex;
        height: 100%;
    }
    .main-content{
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
        
        
    }
     .outlet-box {
        flex: 1;
        overflow-y: auto;   /* ← only outlet scrolls */
        
        margin-top: 20px;
        padding-right: 20px;
        padding-left: 20px;
    }
`
