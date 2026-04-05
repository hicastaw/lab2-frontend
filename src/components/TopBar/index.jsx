import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';

function TopBar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Tran Trung Hieu 
        </Typography>
        <Typography variant="h6">
          Photo Sharing App
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;