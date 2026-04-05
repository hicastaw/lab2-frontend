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
import { Divider, List, ListItem, ListItemText, Typography } from "@mui/material";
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
          <ListItem button component={Link} to={`/users/${user._id}`}>
            <ListItemText primary={`${user.first_name} ${user.last_name}`} />
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}


export default UserList;