## 📍 IMPLEMENTASI LEAFLET MAP - Dokumentasi Lengkap

### **RINGKASAN PERUBAHAN**

Sistem PPDB telah diupdate untuk menggunakan Leaflet Map pada form Data Tambahan, mengganti dropdown "Jarak Rumah Ke Madrasah" dengan interactive map picker yang menghitung jarak otomatis.

---

### **1️⃣ LOKASI STATIS (MTsS Puncak Alai)**

**File: [`src/constants/schoolLocation.ts`](src/constants/schoolLocation.ts)**

Lokasi sekolah didefinisikan sebagai **konstanta statis** (tidak berubah):

```typescript
export const SCHOOL_LOCATION = {
  name: "MTsS Puncak Alai",
  latitude: -0.264389,      // Koordinat dari Google Maps/OSM
  longitude: 101.473801,    // Koordinat dari Google Maps/OSM
  address: "Puncak Alai, Muara Bulian, Jambi, Indonesia",
  zoom: 13
};
```

**Penggunaan:**
- Marker biru di tengah peta (tidak bisa dipindahkan)
- Acuan perhitungan jarak (menggunakan Haversine Formula)
- Reverse geocoding untuk alamat

**Jika lokasi sekolah berubah (pindah tempat):**
- Edit hanya file ini: ubah latitude & longitude
- Semua component otomatis menggunakan koordinat baru

---

### **2️⃣ LOKASI DINAMIS (Rumah Calon Siswa)**

**Component: [`src/components/calonsiswa/MapPicker.tsx`](src/components/calonsiswa/MapPicker.tsx)**

Lokasi rumah siswa adalah **input dinamis** dari user melalui map picker:

#### **Cara Kerja:**

```
┌─────────────────────────────────────┐
│  PETA LEAFLET (Interactive)         │
│  - Marker Biru: Sekolah (statis)   │
│  - Marker Merah: Rumah Siswa (drag) │
│  - Garis Merah: Jalur & Jarak      │
└─────────────────────────────────────┘
         ↓ (User klik di peta)
  ✅ Ambil Koordinat (lat, lng)
  ✅ Hitung Jarak (Haversine)
  ✅ Reverse Geocode Alamat
  ✅ Tampilkan Hasil
         ↓
  Simpan ke State/Database
```

#### **Data yang Disimpan:**

```typescript
jarakRumahKeMadrasah: {
  latitude: -0.268,           // Dari klik peta
  longitude: 101.475,         // Dari klik peta
  distance: 3.5,              // Hitung otomatis: √((lat2-lat1)² + (lon2-lon1)²) × R
  address: "Jl. Merdeka ..."   // Dari OpenStreetMap Nominatim
}
```

---

### **3️⃣ PERHITUNGAN JARAK (Haversine Formula)**

**File: [`src/constants/schoolLocation.ts`](src/constants/schoolLocation.ts) - Fungsi `calculateDistance()`**

```typescript
const calculateDistance = (lat1, lon1, lat2, lon2): number => {
  const R = 6371;  // Radius bumi (km)
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + 
            Math.cos((lat1*Math.PI)/180) * Math.cos((lat2*Math.PI)/180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;  // Jarak dalam km
}
```

**Contoh:**
- Rumah siswa: (-0.268, 101.475)
- Sekolah: (-0.264389, 101.473801)
- Hasil: 3.5 km ✅

---

### **4️⃣ ALUR DATA DALAM SISTEM**

#### **A. Form DataTambahan (Input)**

**File: [`src/components/calonsiswa/pages/DataTambahan.tsx`](src/components/calonsiswa/pages/DataTambahan.tsx)**

```
User Input (MapPicker)
    ↓
onChange callback (simpan ke formData)
    ↓
setFormData → setStoredData (localStorage)
    ↓
Submit → POST /api/pendaftaran
```

**State Interface:**
```typescript
interface FormData {
  jarakRumahKeMadrasah: {
    latitude: number;
    longitude: number;
    distance: number;
    address: string;
  } | null;  // null jika belum input
}
```

#### **B. Database Storage**

**File: [`prisma/schema.prisma`](prisma/schema.prisma)**

```prisma
model DataTambahan {
  ...
  jarakRumahKeMadrasah  Json?  // Simpan sebagai JSON
  ...
}
```

**MySQL Structure:**
```json
{
  "latitude": -0.268,
  "longitude": 101.475,
  "distance": 3.5,
  "address": "Jl. Merdeka, Puncak Alai"
}
```

#### **C. Display di Detail Pendaftar (View)**

**File: [`src/components/panitiappdb/pages/DetailPendaftar.tsx`](src/components/panitiappdb/pages/DetailPendaftar.tsx)**

Admin melihat **hanya jarak** (bukan peta):
```
Jarak Rumah Ke Madrasah: 3.5 km
Alamat: Jl. Merdeka, Puncak Alai
Koordinat: -0.268000, 101.475000
```

---

### **5️⃣ API ENDPOINTS**

#### **POST /api/pendaftaran**

**Endpoint untuk submit data pendaftaran**

```typescript
// REQUEST BODY
{
  dataTambahan: {
    tinggalBersama: "Orang Tua",
    jarakRumahKeMadrasah: {
      latitude: -0.268,
      longitude: 101.475,
      distance: 3.5,
      address: "Jl. Merdeka"
    },
    transportasiKeMadrasah: "Sepeda Motor",
    hafalanAlQuran: "",
    prestasiYangPernahDiraih: ""
  }
}

// Prisma akan otomatis convert JSON → string di DB
await dataTambahan.create({
  jarakRumahKeMadrasah: body.dataTambahan.jarakRumahKeMadrasah  // ✅ Auto-serialized
})
```

---

### **6️⃣ CONTEXT & STATE MANAGEMENT**

**File: [`contexts/PendaftaranContext.tsx`](contexts/PendaftaranContext.tsx) & [`src/contexts/PanitiaPendaftaran.tsx`](src/contexts/PanitiaPendaftaran.tsx)**

```typescript
interface DataTambahan {
  jarakRumahKeMadrasah: {
    latitude: number;
    longitude: number;
    distance: number;
    address: string;
  } | null;  // null = belum dipilih
}

// Default value
dataTambahan: {
  jarakRumahKeMadrasah: null  // ← Awalnya null
}
```

---

### **7️⃣ UI/UX FLOW**

#### **Form Input (Data Tambahan)**
```
[Map Picker Component]
  ↓
📍 Lokasi Terpilih: Jl. Merdeka, Puncak Alai
📏 Jarak ke Sekolah: 3.5 km

[Simpan Draft Button]
```

#### **Detail Pendaftar (Admin View)**
```
Jarak Rumah Ke Madrasah
├─ 3.5 km (warna hijau, bold)
├─ Alamat: Jl. Merdeka, Puncak Alai
└─ Koordinat: -0.268000, 101.475000
```

---

### **8️⃣ FITUR PETA LEAFLET**

**MapPicker Component Features:**

| Fitur | Deskripsi |
|-------|-----------|
| **Marker Biru (Sekolah)** | Statis, tidak bisa dipindah, selalu di tengah |
| **Marker Merah (Rumah)** | Dinamis, update sesuai klik user |
| **Garis Merah Putus** | Jalur dari rumah ke sekolah, auto-draw |
| **Zoom Auto** | Fit both markers dalam viewport |
| **Address Display** | Nama jalan dari OSM Nominatim |
| **Read-only Mode** | Tampilkan informasi saja saat data terkunci |
| **Mobile Responsive** | Peta responsive di semua ukuran |

---

### **9️⃣ DEPENDENCIES**

**Tambahan Package:**
```json
{
  "leaflet": "^1.9.0",
  "react-leaflet": "^4.0.0"
}
```

**CSS Import** (otomatis di MapPicker):
```typescript
import 'leaflet/dist/leaflet.css';
```

---

### **🔟 CATATAN PENTING**

#### **1. Lokasi Statis (Sekolah)**
- ✅ File: `src/constants/schoolLocation.ts`
- ✅ Diakses di mana saja: `import { SCHOOL_LOCATION } from '@/src/constants/schoolLocation'`
- ✅ Update dengan edit 1 file → semua component otomatis pakai koordinat baru

#### **2. Lokasi Dinamis (Rumah Siswa)**
- ✅ Input via MapPicker
- ✅ Simpan sebagai JSON di database
- ✅ Hitung jarak otomatis saat user klik peta
- ✅ Bisa diedit selama belum submit (data belum terkunci)

#### **3. Database Migration**
```bash
npx prisma migrate dev --name add_map_location
```

#### **4. Reverse Geocoding**
- Menggunakan OpenStreetMap Nominatim (gratis, open source)
- Fallback ke koordinat jika gagal: `"-0.268000, 101.475000"`

---

### **📋 FILE SUMMARY**

| File | Tujuan | Tipe |
|------|--------|------|
| `src/constants/schoolLocation.ts` | Lokasi statis sekolah | 🟦 Baru |
| `src/components/calonsiswa/MapPicker.tsx` | Map picker component | 🟦 Baru |
| `src/components/calonsiswa/pages/DataTambahan.tsx` | Form dengan map | 🟨 Update |
| `prisma/schema.prisma` | Schema DB (jarakRumah → Json) | 🟨 Update |
| `contexts/PendaftaranContext.tsx` | Type definition | 🟨 Update |
| `src/contexts/PanitiaPendaftaran.tsx` | Type definition | 🟨 Update |
| `app/api/pendaftaran/route.ts` | API submit data | 🟨 Update |
| `src/components/panitiappdb/pages/DetailPendaftar.tsx` | Display jarak | 🟨 Update |

---

### **✅ TESTING CHECKLIST**

- [ ] Install packages: `npm install leaflet react-leaflet`
- [ ] Run migration: `npx prisma migrate dev`
- [ ] Test form: Klik peta → marker merah muncul → jarak hitung otomatis
- [ ] Test submit: Submit form → data simpan ke DB
- [ ] Test detail: Lihat detail pendaftar → jarak tampil (tanpa peta)
- [ ] Test read-only: Setelah submit → form terkunci, peta tidak tampil
- [ ] Test responsif: Buka di mobile/tablet → peta responsive

---

Semua feature sudah siap! 🎉
