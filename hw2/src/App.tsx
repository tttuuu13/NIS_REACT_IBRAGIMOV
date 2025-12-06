import React from 'react';
import { EventProvider } from './context/EventContext';
import Dashboard from './pages/Dashboard';
import EventLog from './components/EventLog/EventLog';
import { Box, CssBaseline } from '@mui/material';
import './styles/global.scss';

function App() {
  return (
    <EventProvider>
        <CssBaseline />
        <Box sx={{ display: 'flex' }}>
            <Box component="main" sx={{ flexGrow: 1 }}>
                <Dashboard />
            </Box>
            <EventLog />
        </Box>
    </EventProvider>
  );
}

export default App;