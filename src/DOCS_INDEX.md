# 📚 Finpra - Dokümantasyon İndeksi

Tüm rehberlere hızlı erişim merkezi.

---

## ⚡ Hızlı Başlangıç

| Dosya | Süre | Seviye | Ne İçin? |
|-------|------|--------|----------|
| **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** | 5 dk | ⭐ Kolay | Zip → GitHub → Vercel (en hızlı yol) |
| **[QUICK_START.md](./QUICK_START.md)** | 3 dk | ⭐ Kolay | Local development başlangıç |

---

## 🚀 GitHub & Deployment

### GitHub'a Yükleme

| Dosya | Süre | İçerik |
|-------|------|--------|
| **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** | 10 dk | Zip dosyasından GitHub'a detaylı rehber |
| **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** | 5 dk | Git komutları özeti |

**Ne zaman kullanılır?**
- ✅ İlk defa GitHub'a proje yüklüyorsanız
- ✅ Figma'dan indirdiğiniz zip dosyasını deploy edecekseniz
- ✅ Git komutları konusunda deneyimsizseniz

---

### Vercel Deployment

| Dosya | Süre | İçerik |
|-------|------|--------|
| **[DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md)** | 5 dk | Adım adım Vercel deployment |
| **[VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)** | 10 dk | Detaylı Vercel guide |
| **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** | 2 dk | Deploy öncesi kontrol listesi |

**Ne zaman kullanılır?**
- ✅ İlk defa Vercel'e deploy ediyorsanız
- ✅ Environment variables ayarlayacaksanız
- ✅ Build settings'i yapılandıracaksanız

---

## 🐛 Sorun Giderme

### Vercel Build Hataları

| Dosya | Hata Tipi | Süre |
|-------|-----------|------|
| **[VERCEL_BUILD_FIX_127.md](./VERCEL_BUILD_FIX_127.md)** | Exit code 127 (command not found) | 2 dk |
| **[VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md)** | Exit code 126, ENOTDIR | 2 dk |
| **[VERCEL_ERROR_ENOTDIR.md](./VERCEL_ERROR_ENOTDIR.md)** | ENOTDIR (detaylı) | 5 dk |
| **[VERCEL_BUILD_GUIDE.md](./VERCEL_BUILD_GUIDE.md)** | Genel build sorunları | 10 dk |

**Ne zaman kullanılır?**
- ❌ "vite: command not found" hatası → **VERCEL_BUILD_FIX_127.md**
- ❌ Build failed hatası alıyorsanız
- ❌ "Command exited with 126" görüyorsanız
- ❌ "ENOTDIR: not a directory" hatası alıyorsanız
- ❌ Cache problemleri yaşıyorsanız

---

### Genel Sorun Giderme

| Dosya | İçerik |
|-------|--------|
| **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** | Tüm yaygın sorunlar ve çözümleri |

**İçindekiler:**
- Local build hataları
- API bağlantı sorunları
- Grafik render problemleri
- Environment variable hataları
- Git ve GitHub sorunları

---

## 📖 Genel Bilgiler

| Dosya | İçerik |
|-------|--------|
| **[README.md](./README.md)** | Proje tanıtımı, özellikler, genel bakış |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | Production deployment stratejileri |

---

## 🗂️ Dokümantasyon Kategorileri

### 1️⃣ Başlangıç (İlk Kez Kullanıcılar)

**Önerilen sıra:**

1. **[README.md](./README.md)** - Projeyi tanıyın
2. **[QUICK_START.md](./QUICK_START.md)** - Local'de çalıştırın
3. **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** - GitHub'a yükleyin
4. **[DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md)** - Vercel'e deploy edin

**Toplam süre**: 20-30 dakika

---

### 2️⃣ Hızlı Deployment (Acil Durum)

**En hızlı yol:**

1. **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** - 5 dakikada deploy

**İçindekiler:**
- Git komutları (kopyala-yapıştır)
- Vercel ayarları (özet)
- Quick troubleshooting

---

### 3️⃣ Sorun Giderme (Build Hataları)

**Hata aldığınızda:**

1. **[VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md)** - 2 dakikada hızlı çözüm
2. Hala çözülmediyse → **[VERCEL_ERROR_ENOTDIR.md](./VERCEL_ERROR_ENOTDIR.md)**
3. Hala çözülmediyse → **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)**

---

### 4️⃣ Detaylı Referans

**Derin bilgi için:**

- **[VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)** - Tüm Vercel özellikleri
- **[VERCEL_BUILD_GUIDE.md](./VERCEL_BUILD_GUIDE.md)** - Build process detayları
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production stratejileri

---

## 🎯 Senaryoya Göre Rehber Seçimi

### Senaryo 1: "Zip dosyamı deploy etmek istiyorum"

1. **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** - Zip → GitHub
2. **[DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md)** - GitHub → Vercel

**VEYA (daha hızlı):**

**[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** - Tüm süreç 5 dakikada

---

### Senaryo 2: "Build hatası alıyorum"

**Exit code 126 veya ENOTDIR:**

1. **[VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md)** - 2 dakikada çözüm
2. Çözülmediyse → **[VERCEL_ERROR_ENOTDIR.md](./VERCEL_ERROR_ENOTDIR.md)**

**Başka bir hata:**

**[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Tüm hatalar

---

### Senaryo 3: "Local'de çalıştırmak istiyorum"

**[QUICK_START.md](./QUICK_START.md)** - 3 dakikada hazır

---

### Senaryo 4: "Git bilmiyorum, GitHub'a nasıl yüklerim?"

**[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** - Adım adım resimli anlatım

**Alternatif:**

GitHub Desktop kullanın (GUI) - Rehberde anlatılıyor

---

### Senaryo 5: "Her şey çalışıyor, production'a nasıl alırım?"

1. **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** - Kontrol listesi
2. **[DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md)** - Deploy adımları

---

## 📊 Dosya Karşılaştırması

| Özellik | QUICK_DEPLOY | GITHUB_UPLOAD | DEPLOYMENT_FINAL | VERCEL_QUICK_FIX |
|---------|--------------|---------------|------------------|------------------|
| **Süre** | 5 dk | 10 dk | 5 dk | 2 dk |
| **Seviye** | Kolay | Kolay | Orta | Kolay |
| **GitHub** | ✅ Özet | ✅ Detaylı | ❌ Yok | ❌ Yok |
| **Vercel** | ✅ Özet | ✅ Özet | ✅ Detaylı | ✅ Hatalar |
| **Troubleshooting** | ⚠️ Minimal | ⚠️ Minimal | ✅ Var | ✅ Detaylı |
| **Best For** | Hızlı deploy | İlk kez | Production | Hatalar |

---

## 🔍 Anahtar Kelime Arama

**Git/GitHub:**
- GitHub'a nasıl yüklerim? → **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)**
- Git komutları nedir? → **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)**
- Authentication hatası → **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** (Troubleshooting)

**Vercel:**
- Vercel'e deploy → **[DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md)**
- Build hatası → **[VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md)**
- Cache temizleme → **[VERCEL_ERROR_ENOTDIR.md](./VERCEL_ERROR_ENOTDIR.md)**
- Environment variables → **[DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md)**

**Hata Çözme:**
- Exit code 126 → **[VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md)**
- ENOTDIR → **[VERCEL_ERROR_ENOTDIR.md](./VERCEL_ERROR_ENOTDIR.md)**
- API bağlantısı → **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)**

**Local Development:**
- Nasıl başlarım? → **[QUICK_START.md](./QUICK_START.md)**
- Build local'de → **[QUICK_START.md](./QUICK_START.md)**

---

## 📋 Checklist: Tüm Süreç

### ✅ Local Development

- [ ] [QUICK_START.md](./QUICK_START.md) okudum
- [ ] Dependencies yükledim (`npm install`)
- [ ] `.env` dosyası oluşturdum
- [ ] Local'de çalıştırdım (`npm run dev`)
- [ ] Build test yaptım (`npm run build`)

### ✅ GitHub Upload

- [ ] [GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md) okudum
- [ ] GitHub'da repository oluşturdum
- [ ] `.gitignore` dosyası oluşturdum
- [ ] Git init, add, commit, push yaptım
- [ ] GitHub'da dosyaları gördüm

### ✅ Vercel Deployment

- [ ] [DEPLOYMENT_FINAL_STEPS.md](./DEPLOYMENT_FINAL_STEPS.md) okudum
- [ ] [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) tamamladım
- [ ] Vercel'de repository import ettim
- [ ] Build settings ayarladım
- [ ] Environment variables ekledim
- [ ] Deploy başarılı oldu

### ✅ Troubleshooting (Gerekirse)

- [ ] Build hatası aldıysam [VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md) uyguladım
- [ ] Cache temizledim
- [ ] Logs kontrol ettim
- [ ] Local test yaptım

---

## 🆘 Yardım Gerekiyor?

### 1. Dokümantasyonu Kullanın

**Sorun tipine göre:**
- 🔴 Build hatası → Troubleshooting docs
- 🟡 İlk defa deploy → Quick Start docs
- 🟢 Detaylı bilgi → Reference docs

### 2. Checklist'leri Takip Edin

Her dokümanda checklist var. Takip edin!

### 3. Local Test Yapın

Build hatası aldıysanız:
```bash
bash build-test.sh
```

### 4. GitHub/Vercel Support

- **GitHub**: https://github.com/support
- **Vercel**: https://vercel.com/support

---

## 📚 Tüm Dosyalar Listesi

```
finpra/
├── 📖 Genel
│   ├── README.md                      # Proje tanıtımı
│   ├── DOCS_INDEX.md                  # Bu dosya (rehber indeksi)
│   └── Attributions.md                # Katkıda bulunanlar
│
├── ⚡ Hızlı Başlangıç
│   ├── QUICK_START.md                 # Local development (3 dk)
│   ├── QUICK_DEPLOY.md                # Zip → Vercel (5 dk)
│   └── DEPLOYMENT_CHECKLIST.md        # Deploy kontrol listesi
│
├── 🚀 GitHub & Deployment
│   ├── GITHUB_UPLOAD_GUIDE.md         # Zip → GitHub detaylı (10 dk)
│   ├── DEPLOYMENT_FINAL_STEPS.md      # GitHub → Vercel (5 dk)
│   ├── VERCEL_DEPLOYMENT.md           # Vercel detaylı guide
│   └── DEPLOYMENT.md                  # Production stratejileri
│
├── 🐛 Troubleshooting
│   ├── VERCEL_BUILD_FIX_127.md        # Exit code 127 hatası çözümü (2 dk)
│   ├── VERCEL_QUICK_FIX.md            # Build hataları hızlı çözüm (2 dk)
│   ├── VERCEL_ERROR_ENOTDIR.md        # ENOTDIR hatası detaylı
│   ├── VERCEL_BUILD_GUIDE.md          # Build process detayları
│   └── TROUBLESHOOTING.md             # Tüm yaygın sorunlar
│
└── 🛠️ Guidelines
    └── guidelines/Guidelines.md        # Development guidelines
```

---

## 🎓 Öğrenme Yolu

**Yeni başlayanlar için önerilen sıra:**

### Gün 1: Local Development
1. **README.md** - Projeyi tanıyın (5 dk)
2. **QUICK_START.md** - Local'de çalıştırın (10 dk)
3. Kod keşfin! 🧑‍💻

### Gün 2: Git & GitHub
1. **GITHUB_UPLOAD_GUIDE.md** - Git ve GitHub öğrenin (20 dk)
2. Projeyi GitHub'a yükleyin (10 dk)

### Gün 3: Deployment
1. **DEPLOYMENT_CHECKLIST.md** - Hazırlık (5 dk)
2. **DEPLOYMENT_FINAL_STEPS.md** - Deploy edin (10 dk)
3. **Kutlama!** 🎉 Siteniz live!

### İhtiyaç Olursa: Troubleshooting
- **VERCEL_QUICK_FIX.md** - Hızlı çözümler
- **TROUBLESHOOTING.md** - Detaylı sorun giderme

---

## 💡 İpuçları

1. **Sırayla gidin**: Quick Start → GitHub → Deployment
2. **Checklist kullanın**: Her adımı işaretleyin
3. **Local test yapın**: Deploy etmeden önce local'de test edin
4. **Cache temizleyin**: Build hatalarında ilk adım
5. **Logs okuyun**: Hata mesajları size rehberlik eder

---

## 🎯 En Çok Kullanılan 3 Dosya

| Sıra | Dosya | Ne Zaman |
|------|-------|----------|
| 🥇 | **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** | Hızlı deploy istediğinizde |
| 🥈 | **[VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md)** | Build hatası aldığınızda |
| 🥉 | **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** | İlk kez GitHub kullanıyorsanız |

---

## ✅ Son Kontrol

Başlamadan önce:

- [ ] Zip dosyası var ve açılabilir
- [ ] Git yüklü (`git --version`)
- [ ] GitHub hesabı var
- [ ] Vercel hesabı var (yoksa hemen oluşturun!)
- [ ] Terminal/CMD'de rahatım (veya öğrenmeye hazırım!)

**Hepsi tamam mı?** → Başlayın: **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** 🚀

---

**Son Güncelleme**: Aralık 2024  
**Toplam Doküman**: 13 dosya  
**Toplam Süre**: 5 dakika (hızlı) - 60 dakika (detaylı)

**Good luck!** 🍀