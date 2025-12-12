# 📤 Finpra Projesini GitHub'a Yükleme Rehberi

## 🎯 Genel Bakış

Figma'dan indirdiğiniz zip dosyasını GitHub'a yükleyip Vercel'de deploy edeceğiz.

**Toplam Süre**: 5-10 dakika

---

## 📋 Ön Gereksinimler

- ✅ Git yüklü olmalı ([git-scm.com/downloads](https://git-scm.com/downloads))
- ✅ GitHub hesabı ([github.com](https://github.com))
- ✅ Finpra zip dosyası

---

## 🚀 Adım Adım Kurulum

### 1️⃣ GitHub'da Repository Oluşturma (2 dakika)

1. **GitHub'a gidin**: https://github.com
2. **Giriş yapın** (Sign in)
3. Sağ üstte **"+"** butonuna tıklayın → **"New repository"**

**Repository Ayarları:**
```
Repository name: finpra
Description: Finansal Dashboard Uygulaması - AI destekli gelir/gider takibi
Visibility: ✅ Public (veya Private)

❌ Initialize this repository with:
  [ ] Add a README file (BUNU SEÇMEYİN!)
  [ ] Add .gitignore (BUNU SEÇMEYİN!)
  [ ] Choose a license (BUNU SEÇMEYİN!)
```

4. **"Create repository"** butonuna tıklayın

📝 **ÖNEMLİ**: Repository URL'ini kaydedin:
```
https://github.com/YOUR_USERNAME/finpra.git
```

---

### 2️⃣ Zip Dosyasını Hazırlama (1 dakika)

1. **Finpra zip dosyasını bulun** (Figma'dan indirdiğiniz)

2. **Zip'i açın** (Extract/Unzip):
   ```
   Windows: Sağ tık → "Extract All..."
   Mac: Çift tıklama
   Linux: unzip finpra.zip
   ```

3. **Klasör yapısını kontrol edin**:
   ```
   finpra/
   ├── App.tsx
   ├── main.tsx
   ├── index.html
   ├── package.json
   ├── vite.config.ts
   ├── components/
   └── ... (diğer dosyalar)
   ```

---

### 3️⃣ Terminal/Command Prompt Açma

**Windows:**
- `Win + R` → `cmd` yazın → Enter
- VEYA: Finpra klasörüne sağ tık → "Open in Terminal"

**Mac:**
- `Cmd + Space` → "Terminal" yazın → Enter
- VEYA: Finpra klasörüne sağ tık → "Services" → "New Terminal at Folder"

**Linux:**
- `Ctrl + Alt + T`

---

### 4️⃣ Proje Klasörüne Gitme

Terminal'de finpra klasörüne gidin:

```bash
# Windows
cd C:\Users\YourName\Downloads\finpra

# Mac/Linux
cd ~/Downloads/finpra

# Doğru klasörde olduğunuzu kontrol edin
ls        # Mac/Linux
dir       # Windows

# Şunları görmelisiniz:
# App.tsx, main.tsx, package.json, vite.config.ts, components/, ...
```

---

### 5️⃣ Git Kurulumu ve İlk Commit (2 dakika)

```bash
# 1. Git repository'si başlat
git init

# Çıktı:
# Initialized empty Git repository in /path/to/finpra/.git/

# 2. Git kullanıcı bilgilerini ayarlayın (ilk kez yapıyorsanız)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 3. GitHub remote ekleyin (YOUR_USERNAME değiştirin!)
git remote add origin https://github.com/YOUR_USERNAME/finpra.git

# 4. .gitignore dosyası oluşturun (ÖNEMLİ!)
# Aşağıdaki komutu çalıştırın (veya manuel oluşturun)
```

**.gitignore dosyası oluşturun:**

**Windows (Command Prompt):**
```cmd
copy con .gitignore
node_modules
dist
.env
.env.local
.env.*.local
*.log
.DS_Store
Thumbs.db
.vscode
.idea
package-lock.json
^Z
```
(Ctrl+Z sonra Enter)

**Mac/Linux:**
```bash
cat > .gitignore << 'EOF'
node_modules
dist
.env
.env.local
.env.*.local
*.log
.DS_Store
Thumbs.db
.vscode
.idea
package-lock.json
EOF
```

**VEYA** `.gitignore` dosyasını text editor ile manuel oluşturun.

```bash
# 5. Tüm dosyaları staging area'ya ekleyin
git add .

# 6. İlk commit
git commit -m "Initial commit: Finpra Financial Dashboard"

# Çıktı:
# [main (root-commit) abc1234] Initial commit: Finpra Financial Dashboard
#  XX files changed, XXXX insertions(+)
```

---

### 6️⃣ GitHub'a Push (1 dakika)

```bash
# Branch adını main olarak ayarlayın
git branch -M main

# GitHub'a push edin
git push -u origin main

# İlk kez push yapıyorsanız, GitHub giriş ekranı açılabilir
# Kullanıcı adı ve şifrenizi girin (veya Personal Access Token)
```

**GitHub Authentication:**

**Yöntem 1: HTTPS (Önerilen)**
- Username: `YOUR_USERNAME`
- Password: **Personal Access Token** (şifre değil!)

**Token oluşturma:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" (classic)
3. Scopes: `repo` seçin
4. Token'ı kopyalayın (sadece bir kez görünür!)

**Yöntem 2: SSH (İleri seviye)**
```bash
# SSH key oluşturun
ssh-keygen -t ed25519 -C "your.email@example.com"

# Public key'i GitHub'a ekleyin
# Settings → SSH and GPG keys → New SSH key

# Remote URL'i değiştirin
git remote set-url origin git@github.com:YOUR_USERNAME/finpra.git
```

---

### 7️⃣ Başarı Kontrolü ✅

1. **GitHub'da repository'yi açın**:
   ```
   https://github.com/YOUR_USERNAME/finpra
   ```

2. **Dosyaları görüyor musunuz?**
   - ✅ App.tsx
   - ✅ main.tsx
   - ✅ package.json
   - ✅ components/
   - ✅ README.md
   - ✅ ... (tüm dosyalar)

3. **Commit sayısını kontrol edin**:
   - En az 1 commit olmalı

**BAŞARILI!** 🎉 Proje GitHub'da!

---

## 🚀 Vercel'e Deploy (Bonus)

Artık GitHub'da olduğuna göre, Vercel'e deploy çok kolay:

### Yöntem 1: Vercel Dashboard (En Kolay)

1. **Vercel'e gidin**: https://vercel.com
2. **"Add New..."** → **"Project"**
3. **GitHub repository import edin**:
   - "Import Git Repository" → `finpra` seçin
4. **Configure Project**:
   ```
   Framework Preset: Vite
   Root Directory: ./
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install --legacy-peer-deps
   ```
5. **Environment Variables ekleyin**:
   ```
   VITE_API_URL = http://88.222.220.224:8080
   ```
6. **"Deploy"** butonuna tıklayın

**Deploy süresi**: 1-2 dakika

**Sonuç**:
```
✅ Deployment successful!
🌍 Production: https://finpra.vercel.app
```

---

## 🔄 Sonraki Güncellemeler

Kodda değişiklik yaptığınızda:

```bash
# 1. Değişiklikleri kaydedin (VS Code, Notepad++, vb.)

# 2. Git status kontrol edin
git status

# 3. Değişiklikleri ekleyin
git add .

# 4. Commit yapın (açıklayıcı mesaj)
git commit -m "feat: Add new feature"
# veya
git commit -m "fix: Fix bug in Dashboard"
# veya
git commit -m "style: Update colors"

# 5. GitHub'a push edin
git push

# Vercel otomatik deploy edecek!
```

**Commit Message Standartları:**
```
feat: Yeni özellik
fix: Bug düzeltme
style: Tasarım değişikliği
docs: Dokümantasyon
refactor: Kod refactor
test: Test ekleme
chore: Konfigürasyon değişikliği
```

---

## 🐛 Sorun Giderme

### Hata: "git: command not found"

**Çözüm**: Git yükleyin
- Windows: https://git-scm.com/download/win
- Mac: `brew install git` (Homebrew ile)
- Linux: `sudo apt-get install git`

Yükledikten sonra terminal'i kapatıp yeniden açın.

---

### Hata: "remote origin already exists"

```bash
# Mevcut remote'u kaldırın
git remote remove origin

# Yeni remote ekleyin
git remote add origin https://github.com/YOUR_USERNAME/finpra.git
```

---

### Hata: "failed to push some refs"

**Neden**: GitHub'da dosyalar var ama local'de yok (README.md vb.)

**Çözüm**:
```bash
# Önce GitHub'daki değişiklikleri pull edin
git pull origin main --allow-unrelated-histories

# Sonra push edin
git push -u origin main
```

---

### Hata: "Authentication failed"

**Yöntem 1**: Personal Access Token kullanın (şifre yerine)
- GitHub → Settings → Developer settings → Personal access tokens
- Token oluşturun, kopyalayın
- Password yerine token'ı yapıştırın

**Yöntem 2**: Credential helper
```bash
# Windows
git config --global credential.helper wincred

# Mac
git config --global credential.helper osxkeychain

# Linux
git config --global credential.helper cache
```

---

### Hata: "node_modules too large"

**Çözüm**: `.gitignore` kontrol edin

```bash
# .gitignore dosyasında şunlar olmalı:
node_modules
dist
.env

# Eğer node_modules zaten eklendiyse:
git rm -r --cached node_modules
git commit -m "Remove node_modules"
git push
```

---

## 📚 Faydalı Git Komutları

```bash
# Status kontrol
git status

# Değişiklikleri görüntüleme
git diff

# Commit history
git log --oneline

# Son commit'i geri alma (ÖNEMLİ!)
git reset --soft HEAD~1

# Dosya silme (git'ten)
git rm file.txt
git commit -m "Remove file"

# Branch oluşturma
git checkout -b feature/new-feature

# Branch değiştirme
git checkout main

# Branch birleştirme
git merge feature/new-feature
```

---

## 🎯 Checklist

Başarılı upload için:

- [ ] GitHub'da repository oluşturdum
- [ ] Zip dosyasını açtım
- [ ] Terminal/CMD açtım
- [ ] Proje klasörüne gittim (`cd`)
- [ ] `.gitignore` dosyası oluşturdum
- [ ] `git init` yaptım
- [ ] `git remote add origin` yaptım
- [ ] `git add .` yaptım
- [ ] `git commit -m "Initial commit"` yaptım
- [ ] `git push -u origin main` yaptım
- [ ] GitHub'da dosyaları gördüm ✅
- [ ] Vercel'e deploy ettim (opsiyonel) ✅

---

## 🆘 Hala Sorun mu Yaşıyorsunuz?

### GitHub Desktop (GUI Alternatifi)

Git komutları zor geliyorsa:

1. **GitHub Desktop indir**: https://desktop.github.com
2. Uygulamayı aç → **"Add an Existing Repository"**
3. Finpra klasörünü seçin
4. **"Publish repository"** butonuna tıklayın
5. Bitti! 🎉

Çok daha kolay!

---

### Video Tutorial

YouTube'da "How to upload project to GitHub" arayın:
- GUI ile: GitHub Desktop kullanımı
- CLI ile: Terminal komutları

---

## 🎉 Tebrikler!

Artık projeniz:
- ✅ GitHub'da güvende
- ✅ Versiyon kontrolü altında
- ✅ Vercel'de deploy edilmiş (opsiyonel)
- ✅ Otomatik deployment aktif

Her değişiklikte sadece:
```bash
git add .
git commit -m "Update"
git push
```

Ve Vercel otomatik deploy edecek! 🚀

---

**İyi kodlamalar!** 💚

**Sorularınız için**: GitHub Issues veya Vercel Support

---

**Son Güncelleme**: Aralık 2024  
**Yazar**: Finpra Development Team
