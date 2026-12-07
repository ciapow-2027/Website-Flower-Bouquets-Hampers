// =====================================================================
//  PENGATURAN TOKO BUKET & HAMPERS - ALICIA ZINTA MAHARANI (43050250019)
// =====================================================================

// 1) IDENTITAS TOKO
export const TOKO = {
  nama:      "Alice Florist & Hampers",
  tagline:   "Rangkaian buket cantik & hampers spesial untuk setiap momen",
  deskripsi: "Melayani pemesanan buket bunga, buket snack, dan hampers eksklusif.",
  jam:       "Setiap hari, 09.00 - 21.00",
  lokasi:    "Salatiga",
};

// 2) CONFIG FIREBASE (Sesuai dengan yang baru saja kamu salin)
export const firebaseConfig = {
  apiKey: "AIzaSyBSB8xKWCyldFgGLu-wbLuqXwvK5bm04jk",
  databaseURL: "https://toko-buket-alicia-default-rtdb.asia-southeast1.firebasedatabase.app/",
  authDomain: "toko-buket-alicia.firebaseapp.com",
  projectId: "toko-buket-alicia",
  storageBucket: "toko-buket-alicia.firebasestorage.app",
  messagingSenderId: "273621976835",
  appId: "1:273621976835:web:7c66efcc03661342170b36",
  measurementId: "G-K9TS3K4X1Y"
};

// 3) KATEGORI MENU
export const KATEGORI = ["Buket Bunga", "Buket Spesial", "Hampers"];

// 4) DAFTAR PRODUK
export const PRODUK = [
  { nama:"Buket Mawar",            harga:85000,  kategori:"Buket Bunga",   gambar:"img/rose.jpg", emoji:"🌹",       deskripsi:"Fresh mawar segar berkualitas tinggi, cocok untuk momen romantis" },
  { nama:"Buket Bunga Matahari",   harga:75000,  kategori:"Buket Bunga",   gambar:"img/sunflower.jpg", emoji:"🌻",  deskripsi:"Bunga matahari cerah cocok untuk hadiah wisuda" },
  { nama:"Buket Lily",             harga:90000,  kategori:"Buket Bunga",   gambar:"img/Lily.jpg", emoji:"🌺",       deskripsi:"Rangkaian bunga lily anggun dengan aroma harum khas yang tahan lama" },
  { nama:"Buket Snack Cokelat",    harga:55000,  kategori:"Buket Spesial", gambar:"img/coklat.jpg", emoji:"🍫",     deskripsi:"Isi aneka cokelat & camilan favorit" },
  { nama:"Buket Uang 10 Lembar",   harga:45000,  kategori:"Buket Spesial", gambar:"img/uang.jpg", emoji:"💸",       deskripsi:"Jasa rangkai buket uang (belum termasuk nominal uang)" },
  { nama:"Buket Boneka Wisuda",    harga:80000,  kategori:"Buket Spesial", gambar:"img/Graduation.jpg", emoji:"🧸", deskripsi:"Boneka beruang toga mini dipadu bunga artificial" },
  { nama:"Hampers Keramik Tea Set",harga:150000, kategori:"Hampers",       gambar:"img/tea set.jpg", emoji:"🫖",    deskripsi:"Set teko dan cangkir keramik gaya oriental bermotif gunung artistik, dikemas dalam box hadiah mewah berpegangan" },
  { nama:"Hampers Kue Kering",     harga:120000, kategori:"Hampers",       gambar:"img/kue kering.jpg", emoji:"🍪", deskripsi:"Aneka varian cookies premium (chocochips, red velvet, almond & cokelat) dalam kotak eksklusif" },
];
