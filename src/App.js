import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Register from "./pages/Register";
import Info from "./pages/Info";
import { ThemeContextProvider } from "./context/ThemeContext";
import { CssBaseline, Box } from "@mui/material";

function App() {
  // ✅ States للتحكم في الإضافة والتعديل
  const [editIndex, setEditIndex] = useState(null);       // رقم الصف اللي بيتعدل
  const [editingData, setEditingData] = useState(null);   // البيانات نفسها اللي هتتعدل

  return (
    <ThemeContextProvider>
      <CssBaseline />
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Routes>
            {/* ✅ تمرير states للـ Register */}
            <Route
              path="/"
              element={
                <Register
                  editIndex={editIndex}
                  setEditIndex={setEditIndex}
                  editingData={editingData}
                  setEditingData={setEditingData}
                />
              }
            />
            <Route path="/info" element={<Info />} />
          </Routes>
        </Box>
      </Box>
    </ThemeContextProvider>
  );
}

export default App;
