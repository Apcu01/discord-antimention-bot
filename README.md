# 🛡️ Anti-Mention

Korumalı rollerin veya bu rollere sahip üyelerin etiketlenmesini engelleyen Discord botu. Discord.js v14 ile yazılmıştır.

## Özellikler

- Belirlenen korumalı rolleri **doğrudan etiketleme** engelleme
- Korumalı role sahip **üyeleri etiketleme** engelleme (reply ping dahil)
- İhlalde mesajı otomatik silme
- Kademeli ceza: önce uyarı, tekrarında **timeout (susturma)**
- Strike (ihlal) sayacı — belirli süre sonra otomatik sıfırlanır
- Yönetici, muaf rol, muaf kanal, muaf kategori ve korumalı üye **istisnaları**
- Opsiyonel **log kanalı** (embed ile)
- `config.yml` değişikliklerini **anında uygulama** (yeniden başlatma gerekmez)

## Kurulum

```bash
npm install
```

1. `.env.example` dosyasını `.env` olarak kopyalayın ve bot tokenınızı girin:
   ```
   DISCORD_TOKEN=
   ```
2. `config.yml` içindeki ayarları düzenleyin (özellikle `protected_roles`).
3. Botu başlatın:
   ```bash
   npm start
   ```

## Gerekli Ayarlar (Discord Developer Portal)

Bot ayarlarında şu **Privileged Gateway Intents** açık olmalıdır:

- ✅ **Server Members Intent** (üyelerin rollerini okumak için)
- ✅ **Message Content Intent** (log'da mesaj içeriğini göstermek için)

Ayrıca botun rolü, susturulacak/yönetilecek üyelerin rolünden **üstte** olmalı ve şu yetkilere sahip olmalıdır:
`Mesajları Yönet`, `Üyeleri Zaman Aşımına Uğrat (Timeout)`.

## Yapılandırma (`config.yml`)

| Ayar | Açıklama |
|------|----------|
| `enabled` | Sistemi açar/kapatır |
| `protected_roles` | Etiketlenmesi yasak rol ID'leri |
| `exempt_roles` | Sistemden muaf rol ID'leri |
| `ignore_admins` | Yöneticileri yoksay |
| `ignore_protected_members` | Korumalı üyeler etiket atabilsin |
| `whitelist_channels` | Etiketlemenin serbest olduğu kanal ID'leri (çoklu) — thread'leri de kapsar |
| `whitelist_categories` | Etiketlemenin serbest olduğu kategori ID'leri (çoklu) |
| `warning_message` | İlk ihlal uyarı mesajı |
| `warning_delete_after` | Uyarının silinme süresi (sn, 0 = silme) |
| `delete_message` | İhlal mesajını sil |
| `strikes_before_timeout` | Kaç ihlalden sonra timeout (1 = direkt) |
| `timeout_duration` | Timeout süresi (dakika) |
| `timeout_reason` | Timeout sebebi |
| `strike_reset_minutes` | Strike sıfırlanma süresi (dk, 0 = asla) |
| `log_channel` | İhlal log kanalı ID'si (boş = kapalı) |

> Not: Strike sayaçları bellekte tutulur; bot yeniden başlatılırsa sıfırlanır.
