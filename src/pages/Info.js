import React, { useEffect, useState } from "react";
import { Typography, CircularProgress, Box, Paper } from "@mui/material";
import { getPosts } from "../api/api";

function Info() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Fetched Data
      </Typography>
      {data.slice(0, 10).map((item) => (
        <Paper
          key={item.id}
          sx={{ p: 2, mb: 2, backgroundColor: "background.paper" }}
          elevation={3}
        >
          <Typography variant="h6">{item.title}</Typography>
          <Typography variant="body2">{item.body}</Typography>
        </Paper>
      ))}
    </Box>
  );
}

export default Info;
