import React, { useState } from "react";
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Checkbox,
  TextField,
  Tooltip,
  IconButton,
  Button,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
// import AddIcon from "@mui/icons-material/Add"; // خلاص مش محتاجينها
import { useTheme } from "@mui/material/styles";

export default function NamesTable({
  lang,
  textColor,
  names,
  setNames,
  selected,
  setSelected,
  searchName,
  searchPhone,
  onAddClick,
}) {
  const theme = useTheme();
  const [editIndex, setEditIndex] = useState(null);
  const [editName, setEditName] = useState("");

  const t =
    lang === "ar"
      ? {
          add: "إضافة",
          delete: "حذف",
          save: "حفظ",
          cancel: "إلغاء",
          edit: "تعديل",
          name: "الاسم",
          birthdate: "تاريخ الميلاد",
          phone: "رقم الهاتف",
          register: "وقت التسجيل",
          action: "الإجراء",
        }
      : {
          add: "Add",
          delete: "Delete",
          save: "Save",
          cancel: "Cancel",
          edit: "Edit",
          name: "Name",
          birthdate: "Birthdate",
          phone: "Phone",
          register: "Register Time",
          action: "Action",
        };

  const handleDelete = (index) => {
    const newNames = [...names];
    newNames.splice(index, 1);
    setNames(newNames);
    setSelected(selected.filter((i) => i !== index));
  };

  const handleDeleteSelected = () => {
    const newNames = names.filter((_, i) => !selected.includes(i));
    setNames(newNames);
    setSelected([]);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditName(names[index].value);
  };

  const handleSave = (index) => {
    const newNames = [...names];
    newNames[index].value = editName;
    setNames(newNames);
    setEditIndex(null);
    setEditName("");
  };

  const handleCancel = () => {
    setEditIndex(null);
    setEditName("");
  };

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(names.map((_, index) => index));
    } else {
      setSelected([]);
    }
  };

  const handleSelect = (index) => {
    if (selected.includes(index)) {
      setSelected(selected.filter((i) => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  const filteredNames = names.filter(
    (n) =>
      n.value.toLowerCase().includes(searchName.toLowerCase()) &&
      n.phone.includes(searchPhone)
  );

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <Card
        style={{
          width: "900px",
          backgroundColor: theme.palette.mode === "light" ? "#e0e0e0" : "inherit",
        }}
      >
        <CardContent>
          <Table
            size="small"
            style={{
              direction: lang === "ar" ? "rtl" : "ltr",
              color: textColor,
              tableLayout: "fixed",
              width: "100%",
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell
                  colSpan={6}
                  align={lang === "ar" ? "right" : "left"}
                  style={{ color: textColor }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    {/* زرار الإضافة */}
                    <Button variant="contained" color="primary" onClick={onAddClick}>
                      {t.add}
                    </Button>

                    {/* زرار الحذف الجماعى */}
                    {selected.length > 0 && (
                      <Button
                        variant="contained"
                        color="error"
                        onClick={handleDeleteSelected}
                      >
                        {t.delete}
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell align="center" style={{ color: textColor, width: "10%" }}>
                  <Checkbox
                    indeterminate={
                      selected.length > 0 && selected.length < names.length
                    }
                    checked={names.length > 0 && selected.length === names.length}
                    onChange={handleSelectAll}
                  />
                </TableCell>
                <TableCell
                  align={lang === "ar" ? "right" : "left"}
                  style={{ color: textColor, width: "20%" }}
                >
                  {t.name}
                </TableCell>
                <TableCell
                  align={lang === "ar" ? "right" : "left"}
                  style={{ color: textColor, width: "15%" }}
                >
                  {t.birthdate}
                </TableCell>
                <TableCell
                  align={lang === "ar" ? "right" : "left"}
                  style={{ color: textColor, width: "15%" }}
                >
                  {t.phone}
                </TableCell>
                <TableCell
                  align={lang === "ar" ? "right" : "left"}
                  style={{ color: textColor, width: "20%" }}
                >
                  {t.register}
                </TableCell>
                <TableCell align="center" style={{ color: textColor, width: "20%" }}>
                  {t.action}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredNames.map((n, index) => (
                <TableRow key={index}>
                  <TableCell padding="checkbox" align="center">
                    <Checkbox
                      checked={selected.includes(index)}
                      onChange={() => handleSelect(index)}
                    />
                  </TableCell>
                  <TableCell
                    align={lang === "ar" ? "right" : "left"}
                    style={{ color: textColor }}
                  >
                    {editIndex === index ? (
                      <TextField
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        inputProps={{ style: { color: textColor } }}
                      />
                    ) : (
                      n.value
                    )}
                  </TableCell>
                  <TableCell
                    align={lang === "ar" ? "right" : "left"}
                    style={{ color: textColor }}
                  >
                    {n.birthdate}
                  </TableCell>
                  <TableCell
                    align={lang === "ar" ? "right" : "left"}
                    style={{ color: textColor }}
                  >
                    {n.phone}
                  </TableCell>
                  <TableCell
                    align={lang === "ar" ? "right" : "left"}
                    style={{ color: textColor }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span>{n.time}</span>
                      <span style={{ fontSize: "0.8em", color: "gray" }}>{n.date}</span>
                    </div>
                  </TableCell>
                  <TableCell align="center" style={{ color: textColor }}>
                    {editIndex === index ? (
                      <>
                        <Tooltip title={t.save}>
                          <IconButton color="success" onClick={() => handleSave(index)}>
                            <SaveIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={t.cancel}>
                          <IconButton color="error" onClick={handleCancel}>
                            <CloseIcon />
                          </IconButton>
                        </Tooltip>
                      </>
                    ) : (
                      <>
                        <Tooltip title={t.edit}>
                          <IconButton color="primary" onClick={() => handleEdit(index)}>
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={t.delete}>
                          <IconButton color="error" onClick={() => handleDelete(index)}>
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
