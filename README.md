# ElNino — PS5 14.20 Jailbreak (canboytc)

PS5 WebKit jailbreak zinciri (**FontRanges native bootstrap**) — **BreadJS & Ascend** tarafından geliştirildi.
Bu depo, zincirin çalıştığı doğrulanan (PS5 14.20) sürümünü **canboytc** GitHub Pages üzerinden yayınlar ve modern bir arayüzle sunar.

> Sayfa açıldığı anda zincir **otomatik** çalışır. Hiçbir butona basmak gerekmez; sonuç canlı log panelinde görünür.

## Desteklenen firmware

| Firmware | Durum |
| :------: | :---- |
| 14.00 | 🟢 Destekli |
| 14.10 | 🟢 Destekli |
| 14.20 | 🟢 Destekli (bu sayfada doğrulandı) |
| 14.22 | 🟢 Destekli |
| 14.23 | 🟢 Destekli |

## PS5'te nasıl kullanılır?

Kendi bilgisayarınızın IP'sine ihtiyaç yoktur; **Sony'nin güncelleme sunucularını da kapatan** ElNino genel DNS'i kullanılır.

1. **PS5 → Ayarlar → Ağ → İnternet Bağlantısı Kur** → kullandığınız bağlantıyı düzenleyin → **Gelişmiş Ayarlar** → **DNS Ayarları: Elle**.
2. **Birincil DNS: `45.56.67.85`** (İkincil DNS'i boş bırakın). IP ayarlarına dokunmayın, otomatik kalsın.
   Bu DNS, PlayStation güncelleme/mağaza sunucularını `0.0.0.0` adresine yönlendirir; böylece güncelleme indirilmez.
3. **Ayarlar → Kılavuzlar ve İpuçları → Kullanıcı Rehberi**'ni açın. Bu DNS ile rehber doğrudan **PS5 Jailbreak Redirect** sayfasını açar (adres kutusu olan sayfa).
4. Açılan sayfadaki adres kutusuna şunu yazıp **Go**'ya basın:

   **https://canboytc.github.io/elnino/**

5. Zincir kendiliğinden başlar. Başarıda ekranda `pid = ...` satırı ve yeşil "Jailbreak complete!" bildirimi görünür.

> ⚠️ PS5 "Güncelleme mevcut" uyarısı gösterirse **güncellemeyi kurmayın** (14.20'yi kaybetmemek için).

## Payload Manager (v0.6.6)

Jailbreak tamamlandıktan sonra sayfadaki **PS5'e Gönder** butonu Payload Manager'ı (`payloads/pldmgr_v0.6.6.elf`) PS5'teki elfldr'ye (port 9021) tek seferde indirtip çalıştırır. Buton yalnız zincir başarıyla bitince aktif olur.

- Panel: **http://<PS5-IP>:8084** (ör. `http://192.168.1.35:8084`) — PC, telefon veya PS5 tarayıcısından açılır.
- Panelden **kstuff**, etaHEN vb. payload'lar indirilebilir; PC'den `.elf` yüklenebilir.
- **ELF İndir** butonu dosyayı bilgisayara indirir (USB'ye kopyalayıp kullanmak için).
- PC'den komut satırıyla göndermek için: `curl "http://<PS5-IP>:9021/?uri=https://raw.githubusercontent.com/canboytc/elnino/main/payloads/pldmgr_v0.6.6.elf&pipe=0"`

> Not: GitHub Pages `.elf` dosyalarını gzip'li gönderir (Content-Encoding: gzip); PS5'teki elfldr gzip'i açamadığı için `?uri=` adresinde **raw.githubusercontent.com** kullanılmalıdır.

Kaynak: [itsPLK/ps5-payload-manager](https://github.com/itsPLK/ps5-payload-manager) (GPL-3.0).

## 14.20 payload zinciri (güncellendi 26 Aralık 2026)

Jailbreak tamamlandıktan sonra (elfldr 9021) **sırayla** gönderilir: `kstuff.elf` → (FPKG yaması oturana kadar ~20-30 sn bekle; ekranda **"FPKG patch installed successfully"** bildirimini gör) → `ShadowMountPlus.elf` → `nanodns.elf` → `ftpsrv.elf`.
Dosyalar `payloads/` klasöründe (raw.githubusercontent.com üzerinden indirilebilir) — SHA-256 değerleri kaynak sürümlerin resmî digest'leriyle birebir aynıdır.

| Payload | Sürüm / kaynak | SHA-256 |
|---|---|---|
| `kstuff.elf` | ElKerninoStuff **0.1.4** — [Fenix46/kstuff-ng-14.xx](https://github.com/Fenix46/kstuff-ng-14.xx/releases/tag/v0.1.4) (14.00–14.42 profilleri; 14.20 dahil. Hızlı alias-L2 kurulumu ~51 sn → ~20 sn, PS4 FPKG desteği) — 2.031.528 bayt | `f8bcdcb3…f4d9` |
| `ShadowMountPlus.elf` | **1.7beta11-14.23.1** — [Fenix46/ShadowMountPlus-14.23](https://github.com/Fenix46/ShadowMountPlus-14.23/releases/tag/1.7beta11-14.23.1) | `e9ffa4dc…e713` |
| `nanodns.elf` | **0.4** — [drakmor/nanoDNS](https://github.com/drakmor/nanoDNS/releases/tag/0.4) | `fea649ce…1ab1` |
| `ftpsrv.elf` | **v0.23** — [ps5-payload-dev/ftpsrv](https://github.com/ps5-payload-dev/ftpsrv/releases/tag/v0.23) | `93a20d62…2ab9` |

- Doğrudan PS5'e gönderme (guide sayfası yerine PC'den): `curl "http://192.168.1.35:9021/?uri=https://raw.githubusercontent.com/canboytc/elnino/main/payloads/kstuff.elf"`
- Çevrimdışı tek tuş: [eymenhuda/elnino-autoloader](https://github.com/eymenhuda/elnino-autoloader) v1.0.0 — bir kez kurulur, sonra ElNino ana ekrandan DNS/PC olmadan açılır; USB'deki `ps5_autoloader/autoload.txt` listesini kendisi gönderir.
- **ElKerninoStuff 0.1.4 notları (14.20 için):** 14.00–14.42 aralığında test edildi; 14.20 profili 0.1.2'den beri vardı, 0.1.3 PS4 FPKG + 14.40/14.42 profillerini, 0.1.4 ise hızlandırılmış alias-L2 yüklemesini (~51 sn → ~20 sn) getirdi. Geliştirici HEN olmadan çalıştırmayı ve deneysel görmeyi öneriyor; retail oyunlarda kupa (trophy) hatası hâlâ açık. Aynı kstuff'u üst üste gönderme.

## Ekran görüntüsü / arayüz

- Koyu, sade ve dikkat çekici arayüz: canlı durum, ilerleme çubuğu, geçen süre ve renkli canlı log konsolu.
- Log satırları İngilizce (zincirin kendi çıktısı), arayüz metinleri Türkçe.

## Credits

- **BreadJS** & **Ascend** — ElNino zinciri (kaynak: https://github.com/BreadJS/elnino)
- **SSN (Jaden Miller)** — userland R/W
- **TFujiwara** — NaN subscription
- **discodrew** — Claude subscription
- **UnknownLabs community**

Bu depo yalnızca barındırma + arayüz katmanıdır; zincirin hakları orijinal geliştiricilerine aittir.
