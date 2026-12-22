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
- PC'den komut satırıyla göndermek için: `curl "http://<PS5-IP>:9021/?uri=https://canboytc.github.io/elnino/payloads/pldmgr_v0.6.6.elf&pipe=0"`

Kaynak: [itsPLK/ps5-payload-manager](https://github.com/itsPLK/ps5-payload-manager) (GPL-3.0).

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
