# 🚀 Finpra - Deployment Rehberi

## 📋 İçindekiler
1. [Supabase Backend Kurulumu](#supabase-backend)
2. [Vercel ile Frontend Deploy](#vercel-deploy)
3. [Netlify ile Deploy](#netlify-deploy)
4. [Özellikler](#features)

---

## 🔧 Supabase Backend Kurulumu

### 1. Supabase Projesi Zaten Bağlı! ✅

Backend **tamamen hazır** ve çalışıyor! Finpra Make ile otomatik olarak Supabase'e bağlandı.

### 2. Backend API Endpoint'leri

Tüm API'ler şu base URL üzerinden çalışıyor:
```
https://{projectId}.supabase.co/functions/v1/make-server-eff5cae8
```

**Mevcut Endpoint'ler:**

#### 🔐 Authentication
- `POST /auth/signup` - Yeni kullanıcı kaydı
- Giriş işlemi client-side (Supabase Auth)

#### 💳 Accounts (Hesaplar)
- `GET /accounts` - Kullanıcının tüm hesaplarını getir
- `POST /accounts` - Hesapları kaydet/güncelle

#### 💰 Transactions (İşlemler)
- `GET /transactions` - Kullanıcının tüm işlemlerini getir
- `POST /transactions` - Yeni işlem ekle

#### ⚙️ Settings (Ayarlar)
- `GET /settings` - Kullanıcı ayarlarını getir
- `PUT /settings` - Kullanıcı ayarlarını güncelle

#### 🎯 Goals (Hedefler)
- `GET /goals` - Kullanıcı hedeflerini getir
- `POST /goals` - Kullanıcı hedeflerini kaydet

---

## 🌐 Frontend Deploy (Vercel - ÖNERİLEN)

### Adım 1: Vercel'e Kaydol
1. [vercel.com](https://vercel.com) adresine git
2. GitHub hesabınla giriş yap

### Adım 2: Projeyi Deploy Et
1. **"New Project"** butonuna tıkla
2. **Import Git Repository** seç
3. Bu repo'yu seç
4. Deploy butonuna bas!

### Adım 3: Ortam Değişkenleri (Otomatik!)
Supabase değişkenleri zaten ayarlandı, ekstra bir şey yapman gerekmiyor! ✅

### Adım 4: Canlıya Al! 🎉
Birkaç saniye içinde şu şekilde bir URL alacaksınız:
```
https://finpra.vercel.app
```

---

## 🌐 Frontend Deploy (Netlify - Alternatif)

### Adım 1: Netlify'a Kaydol
1. [netlify.com](https://netlify.com) adresine git
2. GitHub hesabınla giriş yap

### Adım 2: Site Deploy Et
1. **"Add new site"** → **"Import from Git"**
2. Repo'nu seç
3. Build ayarları:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. **Deploy site** butonuna bas!

---

## ✨ Özellikler

### ✅ Backend Entegrasyonu
- ✅ **Gerçek veritabanı** - PostgreSQL (Supabase)
- ✅ **Authentication** - Email/şifre ile giriş
- ✅ **Multi-device sync** - Veriler tüm cihazlarda senkronize
- ✅ **Güvenli** - Row Level Security (RLS)
- ✅ **Ölçeklenebilir** - Supabase infrastructure

### 💼 Uygulama Özellikleri
- ✅ **Hesap yönetimi** - Banka, kredi kartı, yatırım, birikim
- ✅ **İşlem takibi** - Gelir/gider kayıtları
- ✅ **Çoklu para birimi** - TRY, USD, EUR, GBP
- ✅ **Kripto desteği** - Bitcoin, Ethereum vb. canlı fiyatlar
- ✅ **AI Chat** - Finansal danışmanlık
- ✅ **Görsel fatura işleme** - Fatura yükle, otomatik işle
- ✅ **Raporlama** - Gelir/gider grafikleri
- ✅ **Responsive** - Mobil ve masaüstü uyumlu

### 🎨 Tasarım
- ✅ **Modern UI** - Siyah + Neon Yeşil (#9bff23)
- ✅ **Landing Page** - Profesyonel giriş sayfası
- ✅ **Onboarding** - İlk kullanıcı deneyimi
- ✅ **Settings** - Kapsamlı kullanıcı ayarları

### 🔄 Demo Mode
Kullanıcılar kayıt olmadan demo ile uygulamayı deneyebilir!
- Demo verileri localStorage'da saklanır
- Gerçek hesap oluşturulunca Supabase'e geçiş yapılır

---

## 📊 Veritabanı Şeması

Supabase KV Store kullanıyor, her kullanıcı için:

```
user:{userId}:accounts       → Hesap listesi
user:{userId}:transactions   → İşlem listesi
user:{userId}:settings       → Kullanıcı ayarları
user:{userId}:goals          → Finansal hedefler
```

---

## 🔒 Güvenlik

- ✅ **Authentication** - Supabase Auth
- ✅ **Authorization** - Her API çağrısında access token kontrolü
- ✅ **Data isolation** - Her kullanıcı sadece kendi verilerine erişebilir
- ✅ **HTTPS** - Tüm iletişim şifreli
- ✅ **Email confirmation** - Otomatik (email server kurulumu gerekmiyor)

---

## 🎯 Sonraki Adımlar

### 1. Domain Bağlama (İsteğe bağlı)
Vercel'de:
1. Settings → Domains
2. Custom domain ekle
3. DNS ayarlarını güncelle
4. **finpra.com** gibi bir domain kullan!

### 2. Analytics Ekleme
```bash
npm install @vercel/analytics
```

### 3. SEO Optimizasyonu
- Meta tags ekle
- Sitemap oluştur
- robots.txt ekle

---

## 💡 Önemli Notlar

### Demo Mode vs Real Mode

**Demo Mode:**
- localStorage kullanır
- Kayıt gerekmez
- Veriler sadece o tarayıcıda kalır

**Real Mode (Supabase):**
- Gerçek veritabanı
- Kayıt/giriş gerekir
- Multi-device sync
- Veriler kalıcı ve güvenli

### API Kullanımı

Frontend'de API çağrıları için `/utils/api.ts` kullanılıyor:

```typescript
import { getAccounts, saveAccounts } from '../utils/api';

// Hesapları getir
const accounts = await getAccounts();

// Hesapları kaydet
await saveAccounts(updatedAccounts);
```

---

## 🆘 Sorun Giderme

### Problem: "Unauthorized" hatası
**Çözüm:** Kullanıcı giriş yapmış mı kontrol edin

### Problem: Veriler kayboluyor (Demo mode)
**Çözüm:** Gerçek hesap oluşturun, Supabase'e geçin

### Problem: Deploy hatası
**Çözüm:** 
- `npm install` çalıştırın
- Build errors kontrolü: `npm run build`

---

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. Console'u kontrol edin (F12 → Console)
2. Network sekmesini kontrol edin
3. Supabase Dashboard'da logs'u kontrol edin

---

## 🎉 Tebrikler!

Finpra artık **production-ready** bir uygulama! 🚀

**Özellikler:**
✅ Gerçek backend
✅ Kullanıcı authentication
✅ Veritabanı entegrasyonu
✅ Multi-device sync
✅ Profesyonel UI/UX
✅ Responsive tasarım
✅ Demo mode

**Deploy etmeye hazır!** 🌍
