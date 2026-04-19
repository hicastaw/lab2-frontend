// import React from 'react';
// import { Divider, List, ListItem, ListItemText, Typography } from '@mui/material';
// import { Link } from 'react-router-dom';
// import models from '../../modelData/models';

// function UserList() {
//   const users = models.userListModel(); // Lấy mảng tất cả user [cite: 65]
//   return (
//     <List component="nav">
//       {users.map((item) => (
//         <React.Fragment key={item._id}>
//           <ListItem button component={Link} to={`/users/${item._id}`}>
//             <ListItemText primary={`${item.first_name} ${item.last_name}`} />
//           </ListItem>
//           <Divider />
//         </React.Fragment>
//       ))}
//     </List>
//   );
// }

import React, { useState, useEffect } from "react";
import { Divider, List, ListItem, ListItemText, Typography, Box, Badge, Chip } from "@mui/material";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {
      const result = await fetchModel("/user/list"); // Gọi API lấy list user.
      setUsers(result.data);
    }
    getUsers();
  }, []);

  return (
    <List component="nav">
      {users.map((user) => (
        <React.Fragment key={user._id}>
          <ListItem 
             sx={{ display: 'flex', justifyContent: 'space-between' }}
          >
            <Box component={Link} to={`/users/${user._id}`} sx={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
               <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </Box>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
               {/* Photo count bubble (Green) */}
               {user.photoCount !== undefined && (
                 <Chip 
                    label={user.photoCount} 
                    size="small" 
                    sx={{ backgroundColor: '#4caf50', color: 'white' }} 
                 />
               )}
               {/* Comment count bubble (Red) linking to UserComments */}
               {user.commentCount !== undefined && (
                 <Chip 
                    label={user.commentCount} 
                    size="small" 
                    component={Link}
                    to={`/comments/${user._id}`}
                    clickable
                    sx={{ backgroundColor: '#f44336', color: 'white', textDecoration: 'none' }} 
                 />
               )}
            </Box>
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}

export default UserList;