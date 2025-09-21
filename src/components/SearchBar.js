import React from "react";
import { TextField } from "@mui/material";

export default function SearchBar({ lang, textColor, searchName, setSearchName, searchPhone, setSearchPhone }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: lang === "ar" ? "flex-end" : "flex-start",
        marginBottom: "10px",
        width: "900px",
        margin: "0 auto",
      }}
    >
      <div style={{ display: "flex", gap: "10px", width: "500px" }}>
        <TextField
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          placeholder={lang === "ar" ? "بحث بالاسم..." : "Search by Name..."}
          size="small"
          fullWidth
          InputProps={{ style: { direction: lang === "ar" ? "rtl" : "ltr", color: textColor } }}
        />
        <TextField
          value={searchPhone}
          onChange={(e) => setSearchPhone(e.target.value)}
          placeholder={lang === "ar" ? "بحث برقم الهاتف..." : "Search by Phone..."}
          size="small"
          fullWidth
          InputProps={{ style: { direction: lang === "ar" ? "rtl" : "ltr", color: textColor } }}
        />
      </div>
    </div>
  );
}
