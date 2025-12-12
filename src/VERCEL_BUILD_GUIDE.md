# 🚀 Vercel Build Configuration Guide

## ❌ Hata: Command "npm run build" exited with 126

Bu hata, Vercel build configuration'ında conflict olduğunu gösterir.

## ✅ Çözüm

### 1. Vercel Dashboard Ayarları

1. **Vercel Dashboard'a gidin**: https://vercel.com/dashboard
2. Projenizi seçin
3. **Settings** → **General** sekmesine gidin

### 2. Build & Development Settings

Aşağıdaki ayarları **TAM OLARAK** şöyle yapın:

#### Framework Preset
```
Vite
```
✅ **Doğru**: "Vite" seçili olmalı
❌ **Yanlış**: "Other" veya başka bir şey seçmeyin

#### Build Command
```
npm run build
```
✅ **Doğru**: Sadece `npm run build`
❌ **Yanlış**: `npm install --legacy-peer-deps && npm run build`

**ÖNEMLİ**: Build command'dan `npm install` kısmını kaldırın!

#### Output Directory
```
dist
```
✅ **Doğru**: `dist`
❌ **Yanlış**: Boş bırakmayın

#### Install Command
```
npm install --legacy-peer-deps
```
✅ **Doğru**: `npm install --legacy-peer-deps`
❌ **Yanlış**: Sadece `npm install` (peer dependency hatası verir)

#### Development Command (opsiyonel)
```
npm run dev
```

### 3. Environment Variables

**Settings** → **Environment Variables** sekmesinde:

| Variable Name | Value | Environment |
|--------------|-------|-------------|
| `VITE_API_URL` | `http://88.222.220.224:8080` | Production, Preview, Development |

⚠️ **DİKKAT**: 
- Variable name'de `VITE_` prefix'i olmalı
- Tırnak işareti kullanmayın
- Değeri direkt yazın

### 4. Redeploy

1. Ayarları kaydettikten sonra **Deployments** sekmesine gidin
2. En son deployment'ın yanındaki **"..."** menüsüne tıklayın
3. **"Redeploy"** seçeneğini seçin
4. **"Use existing Build Cache"** seçeneğini KAPATIN
5. **"Redeploy"** butonuna tıklayın

### 5. Build Logs Kontrolü

Deploy ederken build logs'u izleyin:
- ✅ `Running "npm install --legacy-peer-deps"`
- ✅ `Running "npm run build"`
- ✅ `Build Completed`
- ✅ `Deployed to Production`

## 🔧 Alternatif: Vercel CLI ile Deploy

Eğer Dashboard'dan çalışmazsa, CLI kullanın:

```bash
# Vercel CLI yükleyin (global)
npm install -g vercel

# Login
vercel login

# Proje klasöründe
vercel --prod

# Environment variable sorarsa, manuel girin:
# VITE_API_URL = http://88.222.220.224:8080
```

## 🐛 Hala Hata Alıyorsanız

### Kontrol Listesi

- [ ] `vercel.json` dosyası basitleştirildi (buildCommand yok)
- [ ] Package.json'da `"build": "vite build"` var
- [ ] Vercel Dashboard'da Framework Preset = "Vite"
- [ ] Build Command = sadece `npm run build`
- [ ] Install Command = `npm install --legacy-peer-deps`
- [ ] Output Directory = `dist`
- [ ] Environment Variables eklendi
- [ ] Cache temizlenerek redeploy yapıldı

### Local Build Test

Deploy etmeden önce local'de test edin:

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Build
npm run build

# Build başarılı olmalı ve dist/ klasörü oluşmalı
ls dist/

# Preview
npm run preview
```

Build local'de başarılıysa Vercel'de de çalışmalı.

## 📸 Ekran Görüntüleri

### Doğru Vercel Settings:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install --legacy-peer-deps
Node.js Version: 18.x (veya 20.x)
```

## 🎯 Özet

**Sorun**: `vercel.json`'da `buildCommand` tanımlı olması Vercel'in otomatik detection'ı ile çakışıyor.

**Çözüm**: 
1. `vercel.json`'dan build/install command'ları kaldırdık
2. Vercel Dashboard'dan manuel ayar yapıyoruz
3. Framework preset olarak "Vite" seçiyoruz

## ✅ Başarılı Deployment

Build başarılı olduğunda şunu göreceksiniz:

```
✓ Building...
✓ Build Completed
✓ Uploading...
✓ Deployed to production
```

Deployment URL'i: `https://your-project.vercel.app`

---

**Son Güncelleme**: Aralık 2024
