import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: 240,
          boxSizing: "border-box",
          bgcolor: "background.default",   // ✅ نفس خلفية الثيم
          color: "text.primary",           // ✅ لون الكلام من الثيم
        },
      }}
    >
      <List>
        <ListItem button component={Link} to="/">
          <ListItemText primary="التسجيل / Register" sx={{ color: "text.primary" }} />
        </ListItem>
        <ListItem button component={Link} to="/info">
          <ListItemText primary="المعلومات / Info" sx={{ color: "text.primary" }} />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
