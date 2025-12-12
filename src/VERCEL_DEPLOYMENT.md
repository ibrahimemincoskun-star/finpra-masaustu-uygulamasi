# Finpra - Vercel Deployment Guide 🚀

Bu rehber Finpra uygulamasını Vercel'e deploy etmek için gerekli adımları içerir.

## 🎯 Ön Hazırlık

### 1. GitHub Repository Oluşturun
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/finpra.git
git push -u origin main
```

### 2. Vercel Hesabı
- https://vercel.com adresinden ücretsiz hesap oluşturun
- GitHub hesabınızla bağlantı kurun

## 📦 Deployment Adımları

### Yöntem 1: Vercel Dashboard (Önerilen)

1. **Vercel Dashboard'a Gidin**
   - https://vercel.com/dashboard
   - "Add New" → "Project" tıklayın

2. **Repository Seçin**
   - GitHub repository'nizi seçin (finpra)
   - "Import" tıklayın

3. **Proje Ayarlarını Yapın**
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (değiştirmeyın)
   - **Build Command**: `npm install --legacy-peer-deps && npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install --legacy-peer-deps`

4. **Environment Variables Ekleyin**
   
   Aşağıdaki environment variable'ları ekleyin:
   
   ```
   VITE_API_URL=http://88.222.220.224:8080
   ```

   ⚠️ **ÖNEMLİ**: Eğer farklı bir backend API kullanıyorsanız, bu URL'i güncelleyin.

5. **Deploy**
   - "Deploy" butonuna tıklayın
   - İlk deployment 2-3 dakika sürebilir

### Yöntem 2: Vercel CLI

```bash
# Vercel CLI'yi yükleyin
npm i -g vercel

# Proje dizininde
vercel login

# Deployment başlat
vercel

# Production deployment
vercel --prod
```

## 🔧 Environment Variables Ayarlama

Vercel Dashboard'da:
1. Projenize gidin
2. "Settings" → "Environment Variables"
3. Aşağıdaki değişkeni ekleyin:

| Name | Value | Environment |
|------|-------|-------------|
| `VITE_API_URL` | `http://88.222.220.224:8080` | Production, Preview, Development |

## ✅ Deployment Sonrası Kontroller

### 1. Test Edin
- Deployment tamamlandıktan sonra verilen URL'i açın
- Landing page'in doğru göründüğünü kontrol edin
- Demo mod ile giriş yapın
- Bir işlem ekleyin ve silin
- Raporlar sayfasını kontrol edin

### 2. Custom Domain (Opsiyonel)
Vercel Dashboard'da:
1. "Settings" → "Domains"
2. Kendi domain'inizi ekleyin (örn: finpra.com)
3. DNS ayarlarını yapın

### 3. HTTPS
- Vercel otomatik olarak SSL sertifikası sağlar
- Custom domain kullanıyorsanız, sertifika otomatik oluşturulur

## 🔄 Güncelleme (Yeni Deployment)

Her commit'te otomatik deployment:
```bash
git add .
git commit -m "Update: description"
git push origin main
```

Vercel otomatik olarak yeni değişiklikleri deploy eder.

Manuel deployment:
```bash
vercel --prod
```

## 🐛 Sorun Giderme

### Build Hatası
```bash
# Local olarak test edin
npm install --legacy-peer-deps
npm run build
npm run preview
```

### API Bağlantı Hatası
- Environment variable'ların doğru olduğundan emin olun
- Backend API'nin erişilebilir olduğunu kontrol edin
- CORS ayarlarını kontrol edin

### Recharts Grafiklerinde Sorun
- Production build'de grafikler görünmüyorsa:
  - Browser console'u kontrol edin
  - `minWidth` ve `minHeight` prop'larının olduğundan emin olun

## 📊 Performance Optimizasyonları

### 1. Analytics Ekleyin
Vercel Dashboard → Analytics → Enable

### 2. Caching
Vercel otomatik olarak optimize eder, ekstra bir şey yapmanıza gerek yok.

### 3. Image Optimization
- Eğer çok fazla görsel kullanıyorsanız Vercel Image Optimization kullanın

## 🔐 Güvenlik

### Production Checklist
- [ ] Environment variables doğru ayarlandı
- [ ] Backend API güvenli bir protokol kullanıyor (HTTPS)
- [ ] Sensitive data console.log ile loglanmıyor
- [ ] CORS ayarları doğru
- [ ] Rate limiting backend'de aktif

## 📱 Mobile Test

- Chrome DevTools → Device Mode
- Responsive design kontrol edin
- Touch events test edin

## 🎉 Tamamlandı!

Finpra uygulamanız artık canlıda! 🚀

**Deployment URL**: https://your-project.vercel.app

---

## 📞 Destek

Sorun yaşıyorsanız:
- Vercel Docs: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord

## 🆕 Yeni Özellikler Eklerken

1. Local'de test edin
2. Git commit yapın
3. Push edin
4. Vercel otomatik deploy eder
5. Preview URL'den test edin
6. Sorun yoksa main branch'e merge edin
