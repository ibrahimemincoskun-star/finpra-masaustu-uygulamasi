# 🚀 Finpra Deployment Checklist

## ✅ Deployment Öncesi Kontroller

### 1. Code Quality
- [ ] Tüm console.log() ifadeleri production için temizlendi/yorumlandı
- [ ] TypeScript hatası yok (`npm run build` çalışıyor)
- [ ] Tüm import path'leri doğru
- [ ] Unused imports temizlendi

### 2. Environment Variables
- [ ] `.env.example` dosyası oluşturuldu
- [ ] `.env.local` git'e eklenmedi (.gitignore'da)
- [ ] `VITE_API_URL` doğru ayarlandı
- [ ] Vercel'de environment variables ayarlandı

### 3. API Integration
- [ ] Tüm hardcoded API URL'leri `ENV.API_URL` kullanıyor
- [ ] Backend API erişilebilir durumda
- [ ] CORS ayarları doğru yapılandırılmış
- [ ] Authentication flow test edildi

### 4. UI/UX
- [ ] Landing page düzgün görünüyor
- [ ] Responsive design mobile'da test edildi
- [ ] Tüm grafikler (Recharts) düzgün render oluyor
- [ ] Loading states görünüyor
- [ ] Error handling uygulandı

### 5. Performance
- [ ] Build size optimize edildi (`npm run build`)
- [ ] Images optimize edildi
- [ ] Lazy loading uygulandı (gerekiyorsa)
- [ ] Vite config optimize edildi

### 6. Security
- [ ] Sensitive data hardcoded değil
- [ ] API keys environment variables'da
- [ ] Input validation var
- [ ] XSS protection var

### 7. Git Repository
- [ ] `.gitignore` dosyası doğru
- [ ] README.md güncel
- [ ] Commit messages anlamlı
- [ ] Branch strategy belirli

## 📦 Vercel Deployment Steps

### Step 1: Repository Hazırlığı
```bash
git add .
git commit -m "Production ready"
git push origin main
```

### Step 2: Vercel Dashboard
1. **Import Project**
   - [ ] GitHub repository seçildi
   - [ ] Vercel'e import edildi

2. **Configure Project**
   - [ ] Framework: Vite
   - [ ] Build Command: `npm install --legacy-peer-deps && npm run build`
   - [ ] Output Directory: `dist`
   - [ ] Install Command: `npm install --legacy-peer-deps`

3. **Environment Variables**
   ```
   VITE_API_URL = http://88.222.220.224:8080
   ```
   - [ ] Production environment'a eklendi
   - [ ] Preview environment'a eklendi
   - [ ] Development environment'a eklendi

4. **Deploy**
   - [ ] "Deploy" butonuna tıklandı
   - [ ] Build başarılı
   - [ ] Preview URL açıldı

## 🧪 Post-Deployment Testing

### Functional Testing
- [ ] Landing page yükleniyor
- [ ] Demo login çalışıyor
- [ ] Dashboard açılıyor
- [ ] Manuel işlem ekleme çalışıyor
- [ ] İşlem silme çalışıyor
- [ ] Raporlar sayfası çalışıyor
- [ ] Tüm grafikler görünüyor
- [ ] Settings sayfası çalışıyor

### Cross-Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile Testing
- [ ] iOS Safari
- [ ] Android Chrome
- [ ] Responsive breakpoints

### Performance Testing
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 2s
- [ ] Time to Interactive < 3s

## 🔧 Post-Deployment Configuration

### Analytics (Opsiyonel)
- [ ] Vercel Analytics enabled
- [ ] Google Analytics kuruldu (opsiyonel)

### Domain (Opsiyonel)
- [ ] Custom domain eklendi
- [ ] DNS yapılandırıldı
- [ ] SSL sertifikası aktif

### Monitoring
- [ ] Error tracking ayarlandı (Sentry vs.)
- [ ] Uptime monitoring (UptimeRobot vs.)

## 🐛 Common Issues & Solutions

### Issue: Build fails
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### Issue: API connection error
**Solution**: 
- Vercel environment variables kontrol et
- Backend API CORS ayarlarını kontrol et

### Issue: Grafikler görünmüyor
**Solution**: 
- ResponsiveContainer minWidth/minHeight prop'larını kontrol et
- Console error'larını kontrol et

### Issue: Environment variables çalışmıyor
**Solution**: 
- `VITE_` prefix'i olduğundan emin ol
- Vercel'de redeploy yap

## 📝 Final Checklist

- [ ] Production URL çalışıyor
- [ ] Tüm özellikler test edildi
- [ ] Error handling çalışıyor
- [ ] Mobile responsive
- [ ] Performance acceptable
- [ ] Documentation güncel

## 🎉 Deployment Complete!

**Production URL**: `https://your-project.vercel.app`

---

## 📞 Support Resources

- Vercel Documentation: https://vercel.com/docs
- Vite Documentation: https://vitejs.dev
- React Documentation: https://react.dev

## 🔄 Continuous Deployment

Her yeni commit otomatik olarak deploy olacak:

```bash
git add .
git commit -m "Feature: new update"
git push origin main
```

Vercel otomatik olarak:
1. Build yapacak
2. Test edecek
3. Preview URL oluşturacak
4. Production'a deploy edecek (main branch ise)

---

**Last Updated**: $(date)
**Deployment Status**: ✅ Ready
