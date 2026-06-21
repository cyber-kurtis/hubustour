# USTOUR Design System — Handoff Document

> **USTOUR** — Balkan odaklı incoming seyahat acentesi (DMC). Bu doküman, şirketin dahili **App Hub**'ı (tüm web uygulamalarını tek ekranda toplayan, telefona kurulabilir PWA launcher) için hazırlanan design system'in tek dosyalık özetidir.
>
> Slogan: **"Welcome Home"** · Vibe: premium, Linear-clean, mobile-first.

---

## 1. App Kataloğu (onaylı)

| App | Durum | Ne yapar | İkon (Lucide) | Ton |
|---|---|---|---|---|
| Tour Builder | Live | Tur programı oluşturma | `map` | orange |
| Calculator | Live | Maliyet hesaplama | `calculator` | navy |
| Tailor-made | Live | Özel tur kiti editörü | `sliders-horizontal` | teal |
| Proforma | Live | Proforma fatura | `file-text` | sky |
| RLPI | Live | Rooming list + proforma invoice | `list-checks` | green |
| Studio | Live | Instagram post creator | `aperture`* | violet |
| OzUSTOUR | Coming soon | Kendi grup operasyonu takip sistemi | `radar` | slate |
| NaviGuide | Coming soon | Rehber için otel/restoran navigasyon + iletişim | `navigation` | amber |

\* Lucide marka ikonlarını kaldırdığı için `instagram` glifi yok; `aperture` kullanılıyor.

Gruplar: **Operations** (Tour Builder, Calculator, Tailor-made, Proforma, RLPI) · **Content & media** (Studio) · **Coming soon** (OzUSTOUR, NaviGuide).

---

## 2. Renkler

### Marka çekirdeği
| Token | Hex | Kullanım |
|---|---|---|
| `--brand-navy` (`--navy-600`) | `#004090` | Yapı, güven, koyu hero yüzeyler |
| `--brand-orange` (`--orange-500`) | `#FF6B1A` | Tek aksiyon/vurgu rengi |
| `--brand-navy-deep` (`--navy-900`) | `#07203F` | Hero arkaplanı, splash |
| `--brand-orange-ink` (`--orange-700`) | `#C44100` | Turuncu zemin üstü metin |

### Navy rampası
`#eef3fb` 50 · `#d5e2f5` 100 · `#adc4ea` 200 · `#7ba0db` 300 · `#3f6fc4` 400 · `#1a52ab` 500 · **`#004090` 600** · `#00337a` 700 · `#042a5e` 800 · `#07203f` 900 · `#04152a` 950

### Orange rampası
`#fff3ec` 50 · `#ffe1cf` 100 · `#ffc1a0` 200 · `#ff9b66` 300 · `#ff7e3d` 400 · **`#ff6b1a` 500** · `#ed5400` 600 · `#c44100` 700 · `#9a3504` 800 · `#7c2e08` 900

### Nötr (slate — hafif navy'ye çalan soğuk gri)
`#ffffff` 0 · `#fafbfd` 25 · `#f4f6fa` 50 · `#e9edf4` 100 · `#dbe1ec` 200 · `#c2cad9` 300 · `#97a1b5` 400 · `#6c768c` 500 · `#4e576b` 600 · `#3a4256` 700 · `#262d3d` 800 · `#161c29` 900 · `#0d111b` 950

### Durum renkleri (+ soft tint çiftleri)
| Rol | Solid | Tint |
|---|---|---|
| Success / Live | `#1f9d6b` | `#e7f6ef` |
| Warning / Beta / Soon | `#e8a317` | `#fdf3df` |
| Error / Down | `#e0413a` | `#fbe9e8` |
| Info | `#2693d6` | `#e6f3fb` |

### Semantik alias'lar
- **Primary aksiyon (turuncu):** `--primary #ff6b1a` → hover `#ed5400` → press `#c44100`, üstü beyaz
- **Secondary aksiyon (navy):** `--secondary #004090` → hover `#00337a` → press `#042a5e`
- **Metin:** `--text-strong #161c29` · `--text-body #3a4256` · `--text-muted #6c768c` · `--text-subtle #97a1b5` · navy üstü: `rgba(255,255,255,.94)` / muted `rgba(255,255,255,.66)`
- **Yüzeyler:** sayfa `#f4f6fa` · kart `#ffffff` · çukur `#e9edf4` · navy yüzey `#07203f`
- **Kenarlıklar:** subtle `#e9edf4` · default `#dbe1ec` · strong `#c2cad9` · navy üstü `rgba(255,255,255,.12)`
- **Focus ring:** turuncunun %55 saydamı, 3px, 2px offset

### App-icon ton gradyanları (8'li set, 160deg)
| Ton | Gradient |
|---|---|
| orange | `#ff8a4c → #ed5400` |
| navy | `#1a52ab → #00337a` |
| sky | `#45a8e0 → #2176b8` |
| teal | `#2bb6a8 → #0e8378` |
| green | `#36b87e → #1f8a5b` |
| amber | `#f4b942 → #d98708` |
| violet | `#8a73e6 → #5b43c4` |
| slate | `#6c768c → #3a4256` |

---

## 3. Tipografi

**Font: Montserrat** (marka fontu, tüm ağırlıklar — Google Fonts). Rakamlar/kodlar için **JetBrains Mono**.

```css
--font-sans: 'Montserrat', ui-sans-serif, system-ui, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, monospace;
```

| Rol | Boyut | Ağırlık | Not |
|---|---|---|---|
| Display (karşılama) | clamp(32→44px) | 800 | tracking -0.03em |
| H1 | 28px | 700 | tracking -0.015em |
| H2 | 22px | 700 | |
| H3 / bölüm başlığı | 18px | 700 | |
| Title (karo/kart adı) | 16px | 600 | |
| Body | 15px | 400 | line-height 1.45 |
| Small | 14px | 400 | |
| Caption | 13px | 400 | meta, zaman damgası |
| Micro / eyebrow | 11px | 700 | UPPERCASE, tracking 0.12em |

- Para/kod her zaman mono + `tabular-nums`: `€ 1.480,00`, `UST-2026-0417`, `SPU → DBV`
- **Sentence case** her yerde; UPPERCASE yalnız eyebrow etiketlerde.

---

## 4. Boşluk, Radius, Gölge, Motion

**Spacing (4/8pt):** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 px (`--space-1…20`)

**Radius:** xs 6 · sm 10 · md 14 · **lg 20 (karo/kart)** · xl 26 (sheet) · 2xl 34 · pill 999

**Gölgeler (navy tonlu, asla nötr siyah):**
```css
--shadow-xs:  0 1px 2px rgba(7,32,63,.06);
--shadow-sm:  0 2px 6px rgba(7,32,63,.07), 0 1px 2px rgba(7,32,63,.05);
--shadow-md:  0 8px 20px -6px rgba(7,32,63,.12), 0 2px 6px rgba(7,32,63,.06);
--shadow-lg:  0 18px 40px -12px rgba(7,32,63,.18), 0 4px 10px rgba(7,32,63,.06);
--shadow-xl:  0 30px 70px -20px rgba(7,32,63,.28);
--shadow-primary: 0 10px 24px -8px rgba(255,107,26,.45); /* turuncu glow */
```

**Motion:** hızlı ve fiziksel, asla gösterişli değil.
```css
--ease-out:    cubic-bezier(.22,1,.36,1);   /* varsayılan */
--ease-spring: cubic-bezier(.34,1.56,.64,1); /* karo pop */
--dur-fast: 120ms; --dur-base: 200ms; --dur-slow: 320ms;
```
- Hover: buton bir ton koyulaşır; karo -3px yükselir, gölge derinleşir
- Press: scale ile küçülme (buton 0.97, ikon buton 0.92, karo 0.94)
- `prefers-reduced-motion`'a saygı göster

**Layout:** mobile-first, tek kolon, maks 480px ortalanmış; gutter 20px; min dokunma hedefi **44px**; hero+arama üstte, bottom nav sabit.

---

## 5. İkonografi

- **Sistem: [Lucide](https://lucide.dev)** — 2px stroke, yuvarlak uçlar. CDN: `<script src="https://unpkg.com/lucide@latest"></script>`
- App karosu = gradient chip üstünde tek beyaz glif (kanonik eşleme §1'de)
- Emoji **asla** kullanılmaz. Satır içi `→` serbest ("SPU → DBV")
- **Logo:** renkli wordmark açık zeminde, beyaz wordmark navy zeminde. Globe mark = app icon / favicon / PWA tile; mesh asla yeniden renklendirilmez, çevresinde yüksekliğinin ≥%25'i boşluk

---

## 6. Yazım / Ton (içerik kuralları)

- Sıcak ama verimli; satışçı değil. İyi bir concierge gibi: kısa, kibar, yetkin
- Kullanıcıya **sen/siz (you)**; ürün görünmez ("we" yok). Karşılama ilk adla: "Welcome home, Mira"
- Karo etiketi 1-2 kelime; kart açıklaması tek kısa satır
- Mikro-metin sade ve güven verici: "All systems live", "Opened 2h ago", "No apps match that."
- Ünlem ve jargon yok. Avrupa para formatı: `€ 1.480,00`
- Bölge isimleri uzmanlık sinyali: Split, Dubrovnik, Kotor, Mostar, Saraybosna…

---

## 7. Komponent API'leri

Tümü React, stil CSS custom property'lerden. Bundle: `window.USTOURDesignSystem_6a98ac`.

### Button
`variant: primary | secondary | tonal | outline | ghost` · `size: sm(36) | md(44) | lg(52)` · `icon` / `iconRight` (Lucide adı) · `block` · `disabled` · `as="a"`
Pill biçimli; primary turuncu + glow, secondary navy.

### IconButton
`icon` · `label` (zorunlu, a11y) · `variant: ghost | solid | primary | navy | onNavy` · `size: sm | md | lg`. Yuvarlak; `onNavy` koyu barlar için.

### Badge
`tone: solid | navy | neutral | orange | green | amber | red | sky` · `dot` (durum noktası) · `count` (sayı çipi). 22px, uppercase mikro etiket.

### Avatar
`name` (baş harf + deterministik renk) · `src` · `size: sm | md | lg | xl` · `ring` (turuncu) · `status` (yeşil nokta)

### AppTile — hub'ın çekirdek birimi
`icon` · `label` · `sublabel` · `tone` (8 gradient) · `badge` (sayı) · `online` · `size: md(64px) | lg(72px)` · `href`
Hover'da yükselir, basışta 0.94'e küçülür. Coming-soon: `opacity .62` + sublabel "Coming soon".

### AppCard — geniş yatay kart
`icon` · `title` · `description` · `tone` · `badge` (node, ör. `<Badge>Soon</Badge>`) · `href`. Arama sonuçları ve öne çıkanlar için.

### SectionHeader
`eyebrow` (turuncu uppercase) · `title` · `action` + `onAction`/`actionHref` ("See all")

### SearchField
`value`/`defaultValue` · `onChange` · `onClear` · `placeholder` · `size: sm | md`. Pill; focus'ta turuncu kenarlık + ring; doluyken × butonu.

### Logo
`variant: wordmark | mark` · `color: color | white | orange` · `height` · `basePath` (assets klasörüne göreli yol)

### Icon
`name` (Lucide, kebab/Pascal) · `size` (vars. 22) · `strokeWidth` (vars. 2) · `color`

---

## 8. Hub Akışı (UI kit referansı)

1. **Launcher:** navy gradient hero (beyaz logo, "Welcome home, {ad}", "All systems live" pili, app sayısı) → hero'nun altına taşan pill arama → "Recent" yatay kaydırıcı → gruplu 4-kolonlu karo grid'leri → bottom nav (Hub / Activity / You)
2. **Arama:** kataloğu AppCard listesine filtreler; boş durumda `search-x` + "No apps match that."
3. **App açma:** karo → markalı launch splash (navy zemin, spring-pop chip, spinner) → app shell (geri butonu + `apps.ustour.com/{id}` adres satırı)
4. **Coming soon:** soluk karo → teaser ekranı (amber "Coming soon" rozeti + "Notify me")

---

## 9. Dosya Yapısı (proje içinde)

```
styles.css              ← tek global giriş (@import listesi)
tokens/                 ← fonts, colors, typography, spacing, base
assets/                 ← logo-ustour-color/white.png, icon-mark-orange/blue.png
components/core|forms|launcher|brand/   ← .jsx + .d.ts + .prompt.md + kart
foundations/            ← 18 örnek kartı (Design System sekmesi)
ui_kits/app-hub/        ← interaktif launcher prototipi
templates/app-hub/      ← tüketici projeler için template kopyası
SKILL.md                ← Claude Code için Agent Skill sarmalayıcı
readme.md               ← tam rehber
```

## 10. Bilinen Notlar

- Fontlar (Montserrat, JetBrains Mono) Google Fonts CDN'den; offline gerekirse .woff2 vendor'lanmalı
- Lucide CDN'den; `instagram` glifi mevcut değil (marka ikonları kaldırıldı)
- `kurtis-code-logo.png` yalnız atıf için — USTOUR arayüzünde kullanılmaz
- Hub mikro-metinleri şu an İngilizce; Türkçe istenirse `ui_kits/app-hub/` içindeki kopyalar güncellenmeli

---
*USTOUR Design System · Haziran 2026 · #FF6B1A + #004090 · Montserrat · "Welcome Home"*
