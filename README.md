# 🍔 Restoran Sipariş Paneli 

Modern bir restoran sipariş yönetim paneli. Menü yönetimi, sipariş oluşturma ve ödeme işlemlerini hızlı ve pratik şekilde yönetmek için geliştirilmiş bir web uygulaması.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MUI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🌐 Live Demo

Uygulama, Firebase Barındırma kullanılarak dağıtılır.

https://restaurant-order-panel-bd38c.web.app


## 🌟 Özellikler

🍽 **Menü Yönetimi**

- Menüdeki ürünleri listeleme
- Yeni ürün ekleme
- Ürün fiyatlarını düzenleme
- Menüden ürün silme
- Kategorilere göre ürün gruplama

🛒 **Sipariş Oluşturma**
  - Menüden ürün seçerek sipariş oluşturma
  - Sepete ürün ekleme
  - Sepetten ürün çıkarma
  - Ürün adetlerini güncelleme

💳 **Ödeme Yöntemi**
  - Sipariş toplam tutarını hesaplama
  - Sipariş ödeme ile kapatma
  - Sipariş geçmişini görüntüleme

📊 **Sipariş Takibi**
  - Aktif sipariş paneli
  - Son siparişler listesi
  - Sipariş durumunu görüntüleme

## 🚀 Başlangıç

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm

### Kurulum

1. Projeyi klonlayın:
   \`\`\`bash
   git clone https://github.com/yourusername/restaurant-order-panel.git
   cd restaurant-order-panel
   \`\`\`

2. Bağımlılıkları yükleyin:
   \`\`\`bash
   npm install

3. Geliştirme sunucusunu başlatın:
   \`\`\`bash
   npm start

4. Tarayıcınızda açın:
   \`\`\`
   http://localhost:5173
   \`\`\`

### Firebase Kurulumu

1. Firabase Console'da proje oluştur
2. Firestore Database aktif et
3. Firebase config bilgilerini ekle

## 🛠️ Teknolojiler

- **Frontend Framework**: React.js, Vite, Bootstrap, React Icons
- **Backend / Database**: Firebase, Firestore Database
- **State Yönetimi**: React Hooks

## 📁 Proje Yapısı

\`\`\`
src/
├── components/ # Yeniden kullanılabilir UI bileşenleri
│ ├── common/ # Genel amaçlı bileşenler (button, loading, empty state vb.)
│ ├── layout/ # Sayfa düzeni bileşenleri (Header, PageContainer)
│ ├── menu/ # Menü yönetimi ile ilgili bileşenler
│ │ ├── MenuCard.jsx
│ │ ├── MenuForm.jsx
│ │ ├── MenuList.jsx
│ │ └── EditMenuModal.jsx
│ └── order/ # Sipariş işlemleri ile ilgili bileşenler
│ ├── OrderPanel.jsx
│ ├── OrderItem.jsx
│ └── PaymentBox.jsx
│
├── hooks/ # Custom React Hooks
│ └── useMenuItems.js
│
├── services/ # Firebase ve veri servisleri
│ ├── firebase.js
│ └── menuService.js
│
├── utils/ # Yardımcı fonksiyonlar
│ ├── currency.js
│ └── orderHelpers.js
│
├── App.jsx # Ana uygulama bileşeni
├── main.jsx # React uygulamasının giriş noktası
├── App.css # Uygulama stil dosyası
└── index.css # Global stil dosyası
\`\`\`

## 🔍 Özellik Detayları

Uygulama aşağıdaki özellikleri içerir:

- Menü ürün kartları
- Sepet yönetimi
- Sipariş geçmişi
- Kategori bazlı ürün listesi
- Sipariş ödeme sistemi

## 🎯 Geliştirilebilecek Özellikler

- Kullanıcı yetkilendirme (Admin / Garson)
- Masa bazlı sipariş sistemi
- QR Menü sistemi
- Online ödeme entegrasyonu
- Stok yönetimi


