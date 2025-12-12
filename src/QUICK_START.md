# 🚀 Finpra - Quick Start Guide

## Hızlı Deployment (5 Dakika)

### 0. Environment Setup (ÖNEMLİ!)
```bash
# .env dosyası oluşturun
cp .env.example .env

# VEYA manuel olarak:
echo "VITE_API_URL=http://88.222.220.224:8080" > .env
```

⚠️ **DİKKAT**: `.env` dosyası olmadan uygulama çalışmaz!

### 1. GitHub'a Push Edin
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/finpra.git
git push -u origin main
```

### 2. Vercel'e Deploy Edin

**Option A: Vercel Button (En Hızlı)**
1. https://vercel.com/new adresine gidin
2. GitHub repository'nizi seçin
3. Environment Variables ekleyin:
   - `VITE_API_URL`: `http://88.222.220.224:8080`
4. "Deploy" butonuna tıklayın
5. ✅ Tamamlandı! URL'niz hazır

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

### 3. Test Edin
1. Vercel'in verdiği URL'i açın
2. "Demo ile Dene" butonuna tıklayın
3. Dashboard'u görüntüleyin
4. Bir işlem ekleyin
5. ✅ Çalışıyor!

---

## 🔧 Local Development

### Kurulum
```bash
# Dependencies yükleyin
npm install --legacy-peer-deps

# Development server başlatın
npm run dev
```

### Environment Variables
`.env.local` dosyası oluşturun:
```env
VITE_API_URL=http://88.222.220.224:8080
```

### Build
```bash
npm run build
npm run preview
```

---

## 📋 Önemli Dosyalar

| Dosya | Açıklama |
|-------|----------|
| `/config/env.ts` | Environment configuration |
| `/vercel.json` | Vercel deployment config |
| `/.env.example` | Environment variables template |
| `/VERCEL_DEPLOYMENT.md` | Detaylı deployment guide |
| `/DEPLOYMENT_CHECKLIST.md` | Pre-deployment checklist |

---

## 🎯 Deployment Checklist

### Minimum Gereksinimler
- [x] API URL'leri `ENV.API_URL` kullanıyor
- [x] Build çalışıyor (`npm run build`)
- [x] Vercel.json yapılandırıldı
- [x] Environment variables hazır
- [x] .gitignore doğru

### Yapmanız Gerekenler
1. [ ] GitHub repository oluşturun
2. [ ] Code'u push edin
3. [ ] Vercel'e import edin
4. [ ] Environment variables ekleyin
5. [ ] Deploy edin
6. [ ] Test edin

---

## 🐛 Sorun mu Yaşıyorsunuz?

### Build Hatası
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### API Bağlanamıyor
- Vercel Dashboard → Settings → Environment Variables
- `VITE_API_URL` değerini kontrol edin
- Redeploy yapın

### Grafikler Görünmüyor
- Browser console'u kontrol edin
- Cache temizleyin (Ctrl+Shift+R)
- Recharts bağımlılıklarını kontrol edin

---

## 📞 Yardım

- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev

---

## ✅ Başarılı Deployment!

**İlk deployment'ınız başarılı oldu mu?**
- Detaylı guide için: `/VERCEL_DEPLOYMENT.md`
- Checklist için: `/DEPLOYMENT_CHECKLIST.md`

---

**Created**: $(date)
**Status**: ✅ Production Ready