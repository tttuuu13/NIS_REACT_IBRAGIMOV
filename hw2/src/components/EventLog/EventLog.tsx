import React from 'react';
import { Drawer, List, ListItem, ListItemText, Typography, Button, Box } from '@mui/material';
import { useEventLog } from '../../hooks/useEventLog';

const EventLog = () => {
  const { events, clearEvents } = useEventLog();

  return (
    <Drawer
      variant="permanent"
      anchor="right"
      sx={{
        width: 320,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 320,
          boxSizing: 'border-box',
          padding: 2,
        },
      }}
    >
      <Typography variant="h6" gutterBottom>
        Журнал Событий
      </Typography>
      <Button variant="outlined" onClick={clearEvents} sx={{ mb: 2 }}>
        Очистить лог
      </Button>
      <Box sx={{ overflowY: 'auto' }}>
        <List dense>
          {events.length > 0 ? (
            events.map((event, index) => (
              <ListItem key={index}>
                <ListItemText primary={event} />
              </ListItem>
            ))
          ) : (
            <ListItem>
              <ListItemText primary="Событий пока нет..." />
            </ListItem>
          )}
        </List>
      </Box>
    </Drawer>
  );
};

export default EventLog;