import React, { useState, useEffect } from "react";
import { Typography, Box, Card, CardMedia, CardContent, Divider, CardActionArea } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserComments() {
  const { userId } = useParams();
  const [comments, setComments] = useState([]);

  useEffect(() => {
    async function getComments() {
      const result = await fetchModel(`/comment/commentsOfUser/${userId}`);
      setComments(result.data);
    }
    getComments();
  }, [userId]);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>User Comments</Typography>
      {comments.length === 0 ? (
        <Typography>No comments found.</Typography>
      ) : (
        comments.map((c) => (
          <Card key={c._id} sx={{ mb: 4 }}>
            <CardActionArea component={Link} to={`/photos/${c.photo.user_id}`}>
              <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                <CardMedia
                  component="img"
                  sx={{ width: 150, height: 150, objectFit: 'cover' }}
                  image={require(`../../images/${c.photo.file_name}`)}
                  alt="Commented photo"
                />
                <CardContent>
                  <Typography variant="body1">
                    "{c.comment}"
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 1 }}>
                    {new Date(c.date_time).toLocaleString()}
                  </Typography>
                </CardContent>
              </Box>
            </CardActionArea>
          </Card>
        ))
      )}
    </Box>
  );
}

export default UserComments;
