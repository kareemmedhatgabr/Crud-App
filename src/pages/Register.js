// Register.js
import React, { useState } from "react";
import { Container, Button, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ThemeToggle from "../components/ThemeToggle";
import RegisterDialog from "../components/RegisterDialog";
import SearchBar from "../components/SearchBar";
import NamesTable from "../components/NamesTable";

function Register() {
  const theme = useTheme();
  const textColor = theme.palette.mode === "dark" ? "white" : "black";

  const [lang, setLang] = useState("ar");
  const [names, setNames] = useState([]);
  const [selected, setSelected] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [openDialog, setOpenDialog] = useState(false);

  // ✅ الإضافات الجديدة
  const [editIndex, setEditIndex] = useState(null);
  const [editingData, setEditingData] = useState(null);

  const t = lang === "ar" ? { switch: "En" } : { switch: "Ar" };

  return (
    <Container>
      {/* شريط التبديل */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <Button variant="contained" color="secondary" onClick={() => setLang(lang === "en" ? "ar" : "en")}>
          {t.switch}
        </Button>
        <ThemeToggle />
      </div>

      <Typography variant="h4" gutterBottom align="center" style={{ color: textColor }}>
        قائمة الأسماء
      </Typography>

      {/* البحث فوق الجدول مباشرة */}
      <SearchBar
        lang={lang}
        textColor={textColor}
        searchName={searchName}
        setSearchName={setSearchName}
        searchPhone={searchPhone}
        setSearchPhone={setSearchPhone}
      />

      {/* نافذة الإضافة / التعديل */}
      <RegisterDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        lang={lang}
        textColor={textColor}
        setNames={setNames}
        names={names}
        editIndex={editIndex}         // ✅ إضافة
        setEditIndex={setEditIndex}   // ✅ إضافة
        editingData={editingData}     // ✅ إضافة
      />

      {/* الجدول */}
      <NamesTable
        lang={lang}
        textColor={textColor}
        names={names}
        setNames={setNames}
        selected={selected}
        setSelected={setSelected}
        searchName={searchName}
        searchPhone={searchPhone}
        onAddClick={() => {
          setEditIndex(null);       // ✅ عشان يفتح كإضافة جديدة
          setEditingData(null);
          setOpenDialog(true);
        }}
        // تقدر في NamesTable تستدعي setEditIndex & setEditingData عشان التعديل
      />
    </Container>
  );
}

export default Register;
