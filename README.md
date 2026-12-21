# Nabız

**Rapor yazmadan ekibin nabzını tut.**

Küçük ajans ekipleri için sade bir iş takip uygulaması. Ekip yalnızca görevlerin durumunu günceller, haftalık rapor yapılan işlerden otomatik çıkar.

> 🚧 **Geliştirme aşamasında.** Proje adım adım geliştiriliyor. Aşağıdaki özellikler planlanan ilk sürümü (MVP) anlatır.

## Neden?

Çalıştığım dijital ajansta görev takibi için Trello kullanıyorduk ve iki sorun yaşadık:

- **Günlük raporları kimse düzenli yazamıyordu.** İlk günler düzenliydi, iş yoğunlaşınca rapor yazmak ilk bırakılan iş oldu. Oysa bilgi zaten sistemde vardı: Görev tamamlandı olarak işaretlendiğinde "iş bitti" bilgisi kayda geçiyordu.
- **Araç gereğinden karmaşıktı.** Ekip yalnızca görev, yapılacaklar listesi, son tarih ve tamamlandı işaretini kullanıyordu.

Nabız bu yüzden ekibin gerçekten kullandığı özelliklere odaklanır ve raporu insanlara yazdırmak yerine yapılan işlerden üretir.

## Planlanan özellikler (MVP)

- **Çalışma alanı ve ekip:** Ajans bir çalışma alanı oluşturur, ekibi davet linkiyle katılır.
- **Roller ve yetkiler:** Yönetici ve üye rolleri. Herkes yalnızca üyesi olduğu projeleri görür.
- **Projeler ve görevler:** Sorumlu, durum (bekliyor / yapılıyor / tamamlandı), öncelik, son tarih ve kontrol listesi.
- **Yaklaşan ve geciken görevler:** Ekranda renkle öne çıkar.
- **Aktivite kaydı:** Kim, neyi, ne zaman değiştirdi.
- **Haftalık rapor ⭐:** Bu hafta ne bitti, ne gecikti, hangi son tarihler değişti. Aktivite kaydından otomatik hesaplanır.

## Teknolojiler

| Alan | Seçim | Neden? |
|---|---|---|
| Framework | Next.js (App Router), TypeScript, Tailwind CSS | Ön yüz ve sunucu tarafı tek projede |
| Veritabanı | PostgreSQL | Veri ilişkisel: çalışma alanı → proje → görev → kullanıcı |
| ORM | Prisma | Okunaklı şema, tip güvenliği |
| Giriş sistemi | Better Auth | Kullanıcı verisi uygulamanın kendi veritabanında |
| Doğrulama | Zod | Kurallar tek yerde, hem arayüzde hem sunucuda |
| Yayın | Vercel + Neon | GitHub'a gönderince otomatik yayın |

## Yerelde çalıştırma

Gereksinim: Node.js 20.9 veya üstü

```bash
git clone https://github.com/Bilallkeless/nabiz.git
cd nabiz
npm install
npm run dev
```

Ardından tarayıcıda [http://localhost:3000](http://localhost:3000) adresini aç.

| Komut | Ne yapar? |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Canlı ortam için derler |
| `npm run lint` | Kodu ESLint ile kontrol eder |
