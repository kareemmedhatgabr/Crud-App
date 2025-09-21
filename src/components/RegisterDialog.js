import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogActions, TextField, Button } from "@mui/material";

export default function RegisterDialog({
  open,
  onClose,
  lang,
  textColor,
  names,
  setNames,
  editIndex,      
  setEditIndex,   
  editingData
}) {
  const [name, setName] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [formErrors, setFormErrors] = useState({ name: "", birthdate: "", phone: "" });

  const texts = {
    en: {
      placeholder: "Enter Name...",
      birthdate: "Birthdate",
      phone: "Phone Number",
      add: "Add",
      save: "Save",
      cancel: "Cancel",
      phoneError: "Phone number must be digits only (at least 11 digits)",
      nameError: "Please enter a name",
      birthdateError: "Please enter a birthdate",
      phoneRequiredError: "Please enter a phone number",
    },
    ar: {
      placeholder: "اكتب اسم...",
      birthdate: "تاريخ الميلاد",
      phone: "رقم الهاتف",
      add: "إضافة",
      save: "حفظ",
      cancel: "إلغاء",
      phoneError: "رقم الهاتف يجب أن يحتوي على أرقام فقط (11 رقم على الأقل)",
      nameError: "يرجى إدخال الاسم",
      birthdateError: "يرجى إدخال تاريخ الميلاد",
      phoneRequiredError: "يرجى إدخال رقم الهاتف",
    },
  };
  const t = texts[lang];

  // ✅ لو في تعديل نملأ البيانات
  useEffect(() => {
    if (editingData && editIndex !== null) {
      setName(editingData.value);
      setBirthdate(editingData.birthdate);
      setPhone(editingData.phone);
    } else {
      resetForm();
    }
  }, [editingData, editIndex, open]);

  const resetForm = () => {
    setName("");
    setBirthdate("");
    setPhone("");
    setPhoneError("");
    setFormErrors({ name: "", birthdate: "", phone: "" });
  };

  const handleDialogCancel = () => {
    resetForm();
    if (setEditIndex) setEditIndex(null); // ✅ نرجع للوضع الطبيعي (إضافة)
    onClose();
  };

  const handleSaveEntry = () => {
    const errors = { name: "", birthdate: "", phone: "" };
    let hasError = false;

    if (!name.trim()) {
      errors.name = t.nameError;
      hasError = true;
    }
    if (!birthdate.trim()) {
      errors.birthdate = t.birthdateError;
      hasError = true;
    }
    if (!phone.trim()) {
      errors.phone = t.phoneRequiredError;
      hasError = true;
    } else if (phone.length < 11 || phoneError) {
      errors.phone = t.phoneError;
      hasError = true;
    }

    setFormErrors(errors);
    if (hasError) return;

    if (editIndex !== null) {
      // ✅ تعديل
      const updated = [...names];
      updated[editIndex] = { ...updated[editIndex], value: name, birthdate, phone };
      setNames(updated);
    } else {
      // ✅ إضافة
      const now = new Date();
      const time =
        lang === "ar"
          ? now.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
          : now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
      const date = now.toISOString().split("T")[0];

      setNames([...names, { value: name, birthdate, phone, time, date }]);
    }

    resetForm();
    if (setEditIndex) setEditIndex(null); // ✅ نرجع للوضع الطبيعي بعد الحفظ
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleDialogCancel} dir={lang === "ar" ? "rtl" : "ltr"}>
      <DialogContent
        sx={{
          px: 3,
          direction: lang === "ar" ? "rtl" : "ltr",
          textAlign: lang === "ar" ? "right" : "left",
        }}
      >
        <TextField
          label={t.placeholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          margin="dense"
          error={!!formErrors.name}
          helperText={formErrors.name}
          InputProps={{
            style: {
              color: textColor,
              textAlign: lang === "ar" ? "right" : "left",
            },
          }}
          InputLabelProps={{
            style: {
              left: lang === "ar" ? "unset" : 0,
              right: lang === "ar" ? 30 : "unset",
              transformOrigin: lang === "ar" ? "right" : "left",
            },
          }}
        />
        <TextField
          type="date"
          label={t.birthdate}
          value={birthdate}
          onChange={(e) => setBirthdate(e.target.value)}
          fullWidth
          error={!!formErrors.birthdate}
          helperText={formErrors.birthdate}
          InputProps={{
            style: {
              color: textColor,
              textAlign: lang === "ar" ? "right" : "left",
            },
          }}
          InputLabelProps={{
            shrink: true,
            style: {
              left: lang === "ar" ? "unset" : 0,
              right: lang === "ar" ? 30 : "unset",
              transformOrigin: lang === "ar" ? "right" : "left",
            },
          }}
        />
        <TextField
          label={t.phone}
          value={phone}
          onChange={(e) => {
            const value = e.target.value;
            if (value.length <= 11 && /^\d*$/.test(value)) {
              setPhone(value);
              setPhoneError("");
            } else if (!/^\d*$/.test(value)) {
              setPhoneError(t.phoneError);
            }
          }}
          error={!!phoneError || !!formErrors.phone}
          helperText={phoneError || formErrors.phone}
          fullWidth
          margin="dense"
          InputProps={{
            style: {
              color: textColor,
              textAlign: lang === "ar" ? "right" : "left",
            },
          }}
          InputLabelProps={{
            style: {
              left: lang === "ar" ? "unset" : 0,
              right: lang === "ar" ? 30 : "unset",
              transformOrigin: lang === "ar" ? "right" : "left",
            },
          }}
        />
      </DialogContent>
      <DialogActions style={{ justifyContent: lang === "ar" ? "flex-start" : "flex-end" }}>
        <Button onClick={handleDialogCancel} color="error">
          {t.cancel}
        </Button>
        <Button onClick={handleSaveEntry} color="primary" variant="contained">
          {editIndex !== null ? t.save : t.add}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
