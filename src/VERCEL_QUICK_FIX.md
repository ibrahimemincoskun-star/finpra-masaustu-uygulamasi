# ⚡ Vercel Build Error - Quick Fix

## ❌ Hatalar

### Hata 1: Command "npm run build" exited with 126
### Hata 2: ENOTDIR: not a directory, stat '/vercel/path0/src/main.js'

## ✅ Çözüm (2 Dakika)

### Adım 1: Vercel Cache Temizleme (ÇOK ÖNEMLİ!)

1. **Vercel Dashboard** → Projeniz → **Settings** → **General**

2. En alta scroll edin

3. **"Clear Build Cache"** butonunu bulun ve tıklayın

4. Confirm edin

⚠️ **Bu adım çok önemli!** Cache'deki eski konfigürasyon build'i bozuyor.

### Adım 2: Vercel Dashboard Ayarları

1. **Vercel Dashboard** → Projeniz → **Settings** → **General**

2. **Build & Development Settings** kısmını bulun

3. Ayarları **tam olarak** şöyle yapın:

   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install --legacy-peer-deps
   ```

4. **Save** butonuna tıklayın

### Adım 3: Environment Variables

1. **Settings** → **Environment Variables**

2. Yeni variable ekleyin:
   ```
   Name: VITE_API_URL
   Value: http://88.222.220.224:8080
   Environments: Production, Preview, Development (hepsini seçin)
   ```

3. **Save** butonuna tıklayın

### Adım 4: Redeploy

1. **Deployments** sekmesine gidin

2. En son deployment'ın yanındaki **"..."** menüye tıklayın

3. **"Redeploy"** seçin

4. ⚠️ **"Use existing Build Cache"** seçeneğini **KAPATIN**

5. **"Redeploy"** butonuna tıklayın

### Adım 5: Bekleyin ☕

Build logs'u izleyin. Şunları görmelisiniz:

```
✓ Running "npm install --legacy-peer-deps"
✓ Running "npm run build"  
✓ Build Completed in 45s
✓ Deployed to Production
```

## 🎉 Tamamlandı!

Deployment URL'iniz hazır: `https://your-project.vercel.app`

---

## 🐛 Hala Hata Alıyorsanız?

### Local Test Yapın

```bash
# Terminal'de
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

Local'de build başarılıysa:
- Vercel ayarlarını tekrar kontrol edin
- Cache'i temizleyerek redeploy yapın
- Vercel support'a başvurun

### Build Logs'u Kontrol Edin

Vercel Dashboard'da build logs'u açın ve hatayı inceleyin:
- `npm install` komutu başarılı mı?
- `npm run build` komutu çalışıyor mu?
- TypeScript hatası var mı?
- Dependency hatası var mı?

---

## 📚 Daha Fazla Bilgi

Detaylı guide: [VERCEL_BUILD_GUIDE.md](./VERCEL_BUILD_GUIDE.md)

---

**Last Updated**: Aralık 2024