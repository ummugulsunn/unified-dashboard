# Unified Dashboard (Tekil Takip Paneli)

Birden fazla uygulama ve web sitesini tek bir noktadan takip etmenizi sağlayan, minimalist ve modern bir dashboard projesi.

## Özellikler

- **Kart Görünümü**: Sık kullandığınız siteler için özelleştirilebilir kartlar.
- **Kategorilendirme**: İş, Eğlence, Finans gibi kategorilere göre gruplama.
- **Hızlı Erişim**: Tek tıkla ilgili servise gitme imkanı.
- **Modern Arayüz**: Göz yormayan, şık tasarım.

## Kurulum

Bu proje saf HTML/CSS/JS ile yazılmıştır, herhangi bir derleme aracına ihtiyaç duymaz.

1. Repoyu klonlayın:
   ```bash
   git clone https://github.com/KULLANICI_ADI/unified-dashboard.git
   ```
2. `index.html` dosyasını tarayıcınızda açın.

## Yapılandırma

`config.js` dosyasını düzenleyerek kendi sitelerinizi ekleyebilirsiniz:

```javascript
const sites = [
    {
        name: "Gmail",
        url: "https://mail.google.com",
        category: "İş",
        icon: "fa-envelope"
    },
    // ...
];
```

## Lisans

MIT
