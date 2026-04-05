// import React from 'react';
// import { Typography, Button, Box } from '@mui/material';
// import { useParams, Link } from 'react-router-dom';
// import models from '../../modelData/models';

// function UserDetail() {
//   const { userId } = useParams();
//   const user = models.userModel(userId); // Lấy thông tin 1 user [cite: 64]

//   return (
//     <Box sx={{ p: 2 }}>
//       <Typography variant="h4">{`${user.first_name} ${user.last_name}`}</Typography>
//       <Typography variant="h6" color="textSecondary">{user.occupation}</Typography>
//       <Typography variant="body1">Location: {user.location}</Typography>
//       <Typography variant="body2" sx={{ mt: 2 }}>{user.description}</Typography>
      
//       <Button 
//         variant="contained" 
//         sx={{ mt: 3 }} 
//         component={Link} 
//         to={`/photos/${userId}`}
//       >
//         View Photos
//       </Button>
//     </Box>
//   );
// }
// export default UserDetail;

import React, { useState, useEffect } from "react";
import { Typography, Button, Box } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUserData() {
      const result = await fetchModel(`/user/${userId}`); // Gọi API lấy chi tiết user.
      setUser(result.data);
    }
    getUserData();
  }, [userId]); // Nạp lại khi userId thay đổi[cite: 42].

  if (!user) return <Typography>Loading user details...</Typography>;

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4">{`${user.first_name} ${user.last_name}`}</Typography>
      <Typography variant="h6" color="textSecondary">{user.occupation}</Typography>
      <Typography variant="body1">Location: {user.location}</Typography>
      <Typography variant="body2" sx={{ mt: 2 }}>{user.description}</Typography>
      
      <Button variant="contained" sx={{ mt: 3 }} component={Link} to={`/photos/${userId}`}>
        View Photos
      </Button>
    </Box>
  );
}

export default UserDetail;