import React, { useState } from "react";
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { launchImageLibrary } from "react-native-image-picker";
import ImageResizer from "@bam.tech/react-native-image-resizer";
import DocumentPicker from "react-native-document-picker";
import RNFS from "react-native-fs";
import Share from "react-native-share";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { COLORS } from "../theme";

function base64ToUint8Array(base64: string): Uint8Array {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const cleaned = base64.replace(/[^A-Za-z0-9+/=]/g, "");
  const len = cleaned.length;
  let bufferLength = (len * 3) / 4;
  if (cleaned[len - 1] === "=") bufferLength--;
  if (cleaned[len - 2] === "=") bufferLength--;

  const bytes = new Uint8Array(bufferLength);
  let p = 0;
  for (let i = 0; i < len; i += 4) {
    const e1 = chars.indexOf(cleaned[i]);
    const e2 = chars.indexOf(cleaned[i + 1]);
    const e3 = chars.indexOf(cleaned[i + 2]);
    const e4 = chars.indexOf(cleaned[i + 3]);

    const c1 = (e1 << 2) | (e2 >> 4);
    const c2 = ((e2 & 15) << 4) | (e3 >> 2);
    const c3 = ((e3 & 3) << 6) | e4;

    bytes[p++] = c1;
    if (e3 !== 64 && p < bufferLength) bytes[p++] = c2;
    if (e4 !== 64 && p < bufferLength) bytes[p++] = c3;
  }
  return bytes;
}

function uint8ArrayToBase64(bytes: Uint8Array): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b1 = bytes[i];
    const b2 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b3 = i + 2 < bytes.length ? bytes[i + 2] : 0;

    out += chars[b1 >> 2];
    out += chars[((b1 & 3) << 4) | (b2 >> 4)];
    out += i + 1 < bytes.length ? chars[((b2 & 15) << 2) | (b3 >> 6)] : "=";
    out += i + 2 < bytes.length ? chars[b3 & 63] : "=";
  }
  return out;
}

function toPdfSafe(text: string): string {
  return text
    .replace(/[•●]/g, "-")
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function saveAndSharePdf(bytes: Uint8Array, filename: string) {
  const filePath = `${RNFS.CachesDirectoryPath}/${filename}`;
  await RNFS.writeFile(filePath, uint8ArrayToBase64(bytes), "base64");
  try {
    await Share.open({
      url: `file://${filePath}`,
      type: "application/pdf",
      filename,
    });
  } catch {
    Alert.alert("PDF Saved", `Saved at: ${filePath}`);
  }
}

// ---------- 4. RESUME MAKER (PDF EXPORT VIA PDF-LIB) ----------
export function ResumeMakerMobile() {
  const [name, setName] = useState("Rahul Kumar Sharma");
  const [role, setRole] = useState("Graduate • Bilingual Typist & Computer Operator");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [email, setEmail] = useState("rahul@example.com");
  const [education, setEducation] = useState("B.A. - University of Lucknow (2024) - 68.5%");
  const [skills, setSkills] = useState("English Typing 45 WPM, Hindi Typing 35 WPM, MS Office, Tally");
  const [objective, setObjective] = useState(
    "Dedicated graduate seeking a clerical or administrative position where typing speed and accuracy contribute to organizational efficiency."
  );

  const exportResumePdf = async () => {
    try {
      const pdfDoc = await PDFDocument.create();
      const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const page = pdfDoc.addPage([595.28, 841.89]);

      const accent = rgb(0.12, 0.25, 0.54);
      const dark = rgb(0.1, 0.14, 0.22);
      page.drawRectangle({ x: 0, y: 745, width: 595.28, height: 97, color: accent });
      page.drawText(toPdfSafe(name || "Candidate"), { x: 44, y: 800, size: 22, font: fontBold, color: rgb(1, 1, 1) });
      page.drawText(toPdfSafe(role), { x: 44, y: 780, size: 11, font: fontRegular, color: rgb(0.92, 0.95, 1) });
      page.drawText(toPdfSafe(`${phone} | ${email}`), {
        x: 44,
        y: 760,
        size: 10,
        font: fontRegular,
        color: rgb(0.98, 0.85, 0.35),
      });

      let y = 710;
      const drawBlock = (heading: string, body: string) => {
        page.drawText(heading, { x: 44, y, size: 11, font: fontBold, color: accent });
        y -= 18;
        const words = toPdfSafe(body).split(" ");
        let line = "";
        for (const w of words) {
          const test = line ? `${line} ${w}` : w;
          if (fontRegular.widthOfTextAtSize(test, 10) > 505 && line) {
            page.drawText(line, { x: 44, y, size: 10, font: fontRegular, color: dark });
            y -= 15;
            line = w;
          } else {
            line = test;
          }
        }
        if (line) {
          page.drawText(line, { x: 44, y, size: 10, font: fontRegular, color: dark });
          y -= 24;
        }
      };

      drawBlock("CAREER OBJECTIVE", objective);
      drawBlock("EDUCATION", education);
      drawBlock("KEY SKILLS", skills);

      const bytes = await pdfDoc.save();
      await saveAndSharePdf(bytes, "sarkari-selection-resume.pdf");
    } catch {
      Alert.alert("Export Failed", "Could not generate resume PDF.");
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Resume Maker (PDF Download)</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Full Name" style={styles.input} />
      <TextInput value={role} onChangeText={setRole} placeholder="Headline / Target Role" style={styles.input} />
      <TextInput value={phone} onChangeText={setPhone} placeholder="Mobile Number" style={styles.input} />
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" style={styles.input} />
      <TextInput value={education} onChangeText={setEducation} placeholder="Education" multiline style={styles.input} />
      <TextInput value={skills} onChangeText={setSkills} placeholder="Skills" multiline style={styles.input} />
      <TextInput value={objective} onChangeText={setObjective} placeholder="Career Objective" multiline style={styles.input} />
      <TouchableOpacity onPress={exportResumePdf} style={styles.greenBtn}>
        <Text style={styles.btnText}>Generate &amp; Share Resume PDF</Text>
      </TouchableOpacity>
    </View>
  );
}

// ---------- 5. PHOTO & SIGNATURE RESIZER ----------
const PHOTO_PRESETS = [
  { id: "ssc-p", label: "SSC Photo (350×450)", w: 350, h: 450, quality: 70 },
  { id: "ssc-s", label: "SSC Sign (400×200)", w: 400, h: 200, quality: 60 },
  { id: "upsc-p", label: "UPSC Photo (350×350)", w: 350, h: 350, quality: 80 },
  { id: "rrb-p", label: "RRB Photo (200×230)", w: 200, h: 230, quality: 70 },
];

export function PhotoResizerMobile() {
  const [preset, setPreset] = useState(PHOTO_PRESETS[0]);
  const [resultUri, setResultUri] = useState<string | null>(null);
  const [sizeKb, setSizeKb] = useState<number | null>(null);

  const pickAndResize = async () => {
    const picked = await launchImageLibrary({ mediaType: "photo", selectionLimit: 1 });
    const uri = picked.assets?.[0]?.uri;
    if (!uri) return;

    try {
      const resized = await ImageResizer.createResizedImage(
        uri,
        preset.w,
        preset.h,
        "JPEG",
        preset.quality,
        0,
        undefined,
        false,
        { mode: "cover", onlyScaleDown: false }
      );
      const stat = await RNFS.stat(resized.uri.replace("file://", ""));
      setResultUri(resized.uri);
      setSizeKb(Number((Number(stat.size) / 1024).toFixed(1)));
    } catch {
      Alert.alert("Resize Error", "Could not resize selected image.");
    }
  };

  const shareImage = async () => {
    if (!resultUri) return;
    try {
      await Share.open({ url: resultUri, type: "image/jpeg" });
    } catch {
      // user cancelled share sheet
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Photo &amp; Signature Resizer</Text>
      <View style={styles.chipsRow}>
        {PHOTO_PRESETS.map((p) => (
          <TouchableOpacity
            key={p.id}
            onPress={() => setPreset(p)}
            style={[styles.chip, preset.id === p.id && styles.chipActive]}
          >
            <Text style={[styles.chipText, preset.id === p.id && styles.chipTextActive]}>{p.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity onPress={pickAndResize} style={styles.blueBtn}>
        <Text style={styles.btnText}>Pick Image &amp; Resize ({preset.w}×{preset.h})</Text>
      </TouchableOpacity>

      {resultUri && (
        <View style={styles.previewBox}>
          <Image source={{ uri: resultUri }} style={styles.previewImg} resizeMode="contain" />
          <Text style={styles.metaText}>
            Resized: {preset.w}×{preset.h} px {sizeKb ? `• ${sizeKb} KB` : ""}
          </Text>
          <TouchableOpacity onPress={shareImage} style={styles.greenBtn}>
            <Text style={styles.btnText}>Save / Share JPG</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// ---------- 6. PDF TOOLS (MERGE, SPLIT, COMPRESS, JPG TO PDF) ----------
export function PdfToolsMobile() {
  const [busy, setBusy] = useState(false);

  const mergePdfs = async () => {
    try {
      const files = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
        allowMultiSelection: true,
      });
      if (files.length < 2) {
        Alert.alert("Select 2+ PDFs", "Please select at least 2 PDF files to merge.");
        return;
      }
      setBusy(true);
      const merged = await PDFDocument.create();
      for (const file of files) {
        const b64 = await RNFS.readFile(file.uri, "base64");
        const src = await PDFDocument.load(base64ToUint8Array(b64), { ignoreEncryption: true });
        const pages = await merged.copyPages(src, src.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
      }
      await saveAndSharePdf(await merged.save({ useObjectStreams: true }), "merged-sarkari.pdf");
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert("Error", "Could not merge selected PDFs.");
      }
    } finally {
      setBusy(false);
    }
  };

  const splitFirstPage = async () => {
    try {
      const file = await DocumentPicker.pickSingle({ type: [DocumentPicker.types.pdf] });
      setBusy(true);
      const b64 = await RNFS.readFile(file.uri, "base64");
      const src = await PDFDocument.load(base64ToUint8Array(b64), { ignoreEncryption: true });
      const out = await PDFDocument.create();
      const [first] = await out.copyPages(src, [0]);
      out.addPage(first);
      await saveAndSharePdf(await out.save({ useObjectStreams: true }), "page-1-split.pdf");
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert("Error", "Could not split PDF.");
      }
    } finally {
      setBusy(false);
    }
  };

  const compressPdf = async () => {
    try {
      const file = await DocumentPicker.pickSingle({ type: [DocumentPicker.types.pdf] });
      setBusy(true);
      const b64 = await RNFS.readFile(file.uri, "base64");
      const src = await PDFDocument.load(base64ToUint8Array(b64), { ignoreEncryption: true });
      const opt = await PDFDocument.create();
      const pages = await opt.copyPages(src, src.getPageIndices());
      pages.forEach((p) => opt.addPage(p));
      opt.setTitle("");
      opt.setAuthor("");
      await saveAndSharePdf(await opt.save({ useObjectStreams: true }), "compressed-sarkari.pdf");
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert("Error", "Could not optimize PDF.");
      }
    } finally {
      setBusy(false);
    }
  };

  const jpgToPdf = async () => {
    const picked = await launchImageLibrary({
      mediaType: "photo",
      selectionLimit: 10,
      includeBase64: true,
      quality: 0.8,
    });
    if (!picked.assets?.length) return;
    setBusy(true);
    try {
      const doc = await PDFDocument.create();
      for (const asset of picked.assets) {
        if (!asset.base64) continue;
        const bytes = base64ToUint8Array(asset.base64);
        const isPng = asset.type?.includes("png");
        const img = isPng ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        const page = doc.addPage([595.28, 841.89]);
        const scale = Math.min(545 / img.width, 790 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        page.drawImage(img, { x: (595.28 - w) / 2, y: (841.89 - h) / 2, width: w, height: h });
      }
      await saveAndSharePdf(await doc.save({ useObjectStreams: true }), "images-to-pdf.pdf");
    } catch {
      Alert.alert("Error", "Could not convert images to PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.title}>PDF Tools (Merge, Split, Compress, JPG → PDF)</Text>
      <Text style={styles.metaText}>100% private on-device PDF processing</Text>
      <TouchableOpacity onPress={mergePdfs} disabled={busy} style={styles.blueBtn}>
        <Text style={styles.btnText}>Merge Multiple PDFs</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={splitFirstPage} disabled={busy} style={styles.blueBtn}>
        <Text style={styles.btnText}>Split / Extract Page 1 from PDF</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={compressPdf} disabled={busy} style={styles.blueBtn}>
        <Text style={styles.btnText}>Compress / Optimize PDF</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={jpgToPdf} disabled={busy} style={styles.greenBtn}>
        <Text style={styles.btnText}>Convert JPG / Photos to PDF</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  title: { fontSize: 17, fontWeight: "900", color: COLORS.primaryDark },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
    backgroundColor: COLORS.bg,
  },
  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  chip: { backgroundColor: "#f1f5f9", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 99 },
  chipActive: { backgroundColor: COLORS.primaryBright },
  chipText: { fontSize: 11, fontWeight: "800", color: COLORS.textMuted },
  chipTextActive: { color: "#ffffff" },
  blueBtn: { backgroundColor: COLORS.primaryBright, paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  greenBtn: { backgroundColor: COLORS.emerald, paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  btnText: { color: "#ffffff", fontWeight: "900", fontSize: 13 },
  previewBox: { backgroundColor: COLORS.bg, padding: 12, borderRadius: 12, gap: 10, alignItems: "center" },
  previewImg: { width: "100%", height: 180, borderRadius: 8, backgroundColor: "#ffffff" },
  metaText: { fontSize: 12, fontWeight: "700", color: COLORS.textMuted },
});
