const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// HTML dosyasını sunmak için public klasörünü ayarla
app.use(express.static('public'));

// Video dosyalarının nereye ve hangi isimle kaydedileceğini ayarlama
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // 'uploads' adlı klasöre kaydet
    },
    filename: (req, file, cb) => {
        // Dosya adı: kapsul_ZamanDamgasi.webm
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'kapsul_' + uniqueSuffix + '.webm');
    }
});

const upload = multer({ storage: storage });

// POST isteğini karşılama (Videoyu kaydetme API'si)
app.post('/api/video-kaydet', upload.single('kapsulVideosu'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ mesaj: "Lütfen bir video gönderin." });
    }

    // Burada veritabanına (SQL) kayıt işlemi yapılabilir.
    // Örnek: INSERT INTO ZamanKapsulu (KullaniciID, VideoYolu) VALUES (1, req.file.path)

    console.log("Yeni video kapsülü kaydedildi:", req.file.path);
    res.json({ mesaj: "Video başarıyla kaydedildi", dosyaYolu: req.file.path });
});

// Sunucuyu başlat
app.listen(3000, () => {
    console.log('FocusVault sunucusu http://localhost:3000 adresinde çalışıyor...');
});