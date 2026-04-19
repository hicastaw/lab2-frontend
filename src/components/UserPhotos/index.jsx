// import React from 'react';
// import { Typography, Box, Card, CardMedia, CardContent, Divider } from '@mui/material';
// import { useParams, Link } from 'react-router-dom';
// import models from '../../modelData/models';

// function UserPhotos() {
//   const { userId } = useParams();
//   const photos = models.photoOfUserModel(userId); // Lấy danh sách ảnh của user [cite: 77]

//   return (
//     <Box sx={{ p: 2 }}>
//       {photos.map((photo) => (
//         <Card key={photo._id} sx={{ mb: 4 }}>
//           {/* Hiển thị ảnh từ thư mục images [cite: 74] */}
//           <CardMedia
//             component="img"
//             image={require(`../../images/${photo.file_name}`)}
//             alt="User photo"
//           />
//           <CardContent>
//             <Typography variant="caption">Post date: {photo.date_time}</Typography>
//             <Divider sx={{ my: 1 }} />
            
//             <Typography variant="h6">Comments:</Typography>
//             {photo.comments && photo.comments.map((c) => (
//               <Box key={c._id} sx={{ ml: 2, mb: 1 }}>
//                 <Typography variant="body2">
//                   {/* Link dẫn về trang cá nhân của người comment [cite: 33] */}
//                   <Link to={`/users/${c.user._id}`}>
//                     <strong>{c.user.first_name} {c.user.last_name}</strong>
//                   </Link> 
//                   : {c.comment}
//                 </Typography>
//                 <Typography variant="caption" color="textSecondary">{c.date_time}</Typography>
//               </Box>
//             ))}
//           </CardContent>
//         </Card>
//       ))}
//     </Box>
//   );
// }
// export default UserPhotos;

import React, { useState, useEffect } from "react";
import { Typography, Box, Card, CardMedia, CardContent, Divider } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    async function getPhotos() {
      const result = await fetchModel(`/photo/photosOfUser/${userId}`); // Gọi API lấy ảnh[cite: 104].
      setPhotos(result.data);
    }
    getPhotos();
  }, [userId]);

  return (
    <Box sx={{ p: 2 }}>
      {photos.map((photo) => (
        <Card key={photo._id} sx={{ mb: 4 }}>
          <CardMedia
            component="img"
            // Lưu ý: Đường dẫn ảnh lấy từ thư mục images của dự án[cite: 74].
            image={require(`../../images/${photo.file_name}`)}
            alt="User photo"
          />
          <CardContent>
            {/* Định dạng ngày tháng thân thiện [cite: 34] */}
            <Typography variant="caption">
              Post date: {new Date(photo.date_time).toLocaleString()}
            </Typography>
            <Divider sx={{ my: 1 }} />
            
            <Typography variant="subtitle1">Comments:</Typography>
            {photo.comments && photo.comments.map((c) => (
              <Box key={c._id} sx={{ ml: 2, mb: 1, borderLeft: '2px solid #eee', pl: 1 }}>
                <Typography variant="body2">
                  {/* Tên người comment là link dẫn về trang cá nhân [cite: 33] */}
                  <Link to={`/users/${c.user._id}`}>
                    <strong>{c.user.first_name} {c.user.last_name}</strong>
                  </Link> 
                  : {c.comment}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {new Date(c.date_time).toLocaleString()}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;