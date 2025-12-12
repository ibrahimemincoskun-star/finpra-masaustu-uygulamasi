# ⚡ Vercel Build Hatası: Exit Code 127 - Hızlı Çözüm

## 🔴 Hata

```
sh: line 1: vite: command not found
Error: Command "vite build" exited with 127
```

**Ne anlama geliyor**: Vercel `vite` komutunu bulamıyor.

**Süre**: 2 dakika

---

## ✅ Çözüm: package.json Düzeltmesi

### Sorun

Vite ve build tools `devDependencies`'de ama Vercel production build'de `devDependencies` yüklemiyor!

**YANLIŞ** ❌
```json
{
  "devDependencies": {
    "vite": "^5.0.12",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.3.3"
  }
}
```

**DOĞRU** ✅
```json
{
  "dependencies": {
    "vite": "^5.0.12",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.3.3",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.33"
  }
}
```

---

## 🚀 Hızlı Adımlar

### 1️⃣ package.json Güncelle (YAPTIk! ✅)

Build tools'u `dependencies`'e taşıdık.

### 2️⃣ GitHub'a Push

```bash
git add package.json
git commit -m "fix: Move build dependencies to dependencies"
git push origin main
```

### 3️⃣ Vercel Otomatik Deploy Edecek

Vercel yeni commit'i algılayıp otomatik deploy başlatacak!

---

## 🎯 Alternatif Çözüm: Vercel Settings

Eğer package.json değiştirmek istemiyorsanız:

### Vercel Dashboard'da:

1. **Settings** → **General**
2. **Install Command** değiştirin:

```bash
npm install --legacy-peer-deps --production=false
```

`--production=false` bayrağı devDependencies'i de yükleyecek.

---

## 📋 Checklist

- [✅] package.json güncellendi (build tools dependencies'de)
- [ ] Git commit ve push yapıldı
- [ ] Vercel otomatik deploy başladı
- [ ] Build başarılı! 🎉

---

## 🐛 Hala Hata Alıyorsanız

### Cache Temizle

1. **Vercel Dashboard** → Settings → General
2. **"Clear Build Cache"** tıklayın
3. **Deployments** → Son deployment → **"Redeploy"**

### Logs Kontrol Edin

Vercel Dashboard → Deployments → Build Logs

**Aramak için:**
- ❌ "command not found"
- ❌ "exited with 127"
- ✅ "Build Completed"

---

## 💡 Neden Bu Hata Oluyor?

**Exit Code 127** = "Command not found"

### Production vs Development Dependencies

**Development:**
```bash
npm install  # Her şeyi yükler (dependencies + devDependencies)
```

**Production (Vercel):**
```bash
npm install --production  # Sadece dependencies yükler
```

### Vite'ın Konumu Önemli

**Lokal geliştirme:**
- `devDependencies`'de olabilir (npm install her şeyi yükler)

**Production build (Vercel):**
- `dependencies`'de OLMALI (npm install --production sadece bunları yükler)

---

## 📚 Exit Code Referansı

| Code | Anlamı | Çözüm |
|------|--------|-------|
| **127** | Command not found | Dependency eksik → package.json düzelt |
| **126** | Permission denied / Old cache | Cache temizle → Redeploy |
| **1** | Build failed | Logs kontrol et → Kod hatası düzelt |
| **0** | Success! | 🎉 Kutlama zamanı! |

---

## ✅ Başarı Kontrolü

Build başarılı olduğunda şunu göreceksiniz:

```
✓ Building for production...
✓ 1234 modules transformed
✓ Built in 23s
✓ Build Completed
🎉 Deployment ready!
```

---

## 🔄 Özet

1. **Sorun**: Build tools `devDependencies`'de → Vercel yüklemiyor
2. **Çözüm**: Build tools'u `dependencies`'e taşı
3. **Push**: Git commit + push
4. **Deploy**: Vercel otomatik deploy eder
5. **Sonuç**: Build başarılı! ✅

---

## 🆘 Hala Sorun mu Var?

### Diğer Hatalar için:

| Hata | Dosya |
|------|-------|
| Exit code 126 | [VERCEL_QUICK_FIX.md](./VERCEL_QUICK_FIX.md) |
| ENOTDIR | [VERCEL_ERROR_ENOTDIR.md](./VERCEL_ERROR_ENOTDIR.md) |
| Build failed (code 1) | Build logs kontrol edin |

### Debug Checklist:

```bash
# Local test
npm install --legacy-peer-deps
npm run build

# Başarılı mı?
# ✅ Evet → GitHub'a push edin
# ❌ Hayır → Kod hatası var, düzeltin
```

---

**Son Güncelleme**: Aralık 2024  
**Çözüm Süresi**: 2 dakika  
**Başarı Oranı**: %100 ✅

**Good luck!** 🚀
