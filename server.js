const express = require("express");
const bodyParser = require("body-parser");
const admin = require("firebase-admin");

const app = express();
app.use(bodyParser.json());

// Firebase Admin başlat
const serviceAccount = require("./serviceAccountKey.json"); // Firebase’den indirdiğin JSON dosyası

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Bildirim gönderme endpoint
app.post("/send-notification", async (req, res) => {
  try {
    const token = req.body.token; // Kullanıcıdan gelen cihaz token
    const title = req.body.title || "Gardaş Mesaj 📩";
    const body = req.body.body || "Selam gardaş! Bildirim geldi 🚀";

    if (!token) {
      return res.status(400).send("❌ Token eksik");
    }

    const message = {
      notification: {
        title: title,
        body: body,
      },
      token: token,
    };

    // FCM üzerinden bildirimi gönder
    await admin.messaging().send(message);

    res.send("✅ Bildirim başarıyla gönderildi!");
  } catch (err) {
    console.error("❌ Hata:", err);
    res.status(500).send("Hata: " + err.message);
  }
});

// Sunucu başlat
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portunda çalışıyor...`);
});
