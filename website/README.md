# Riya Makeover Studio Salon — Website

Ek premium, mobile-friendly, 6-page salon website. Bina kisi coding ke chal jaati hai — bas files kholni hain.

## Pages
| File | Page |
|------|------|
| `index.html` | Home (hero, services preview, testimonials) |
| `services.html` | Services + full price list |
| `bridal.html` | Bridal makeover packages ⭐ |
| `gallery.html` | Photo gallery |
| `about.html` | About / story + stats |
| `contact.html` | Contact, booking form, map, hours |

## Preview kaise kare
`index.html` par **double-click** karo — browser me site khul jayegi. Bas.

## 📸 Photos add karna (sabse pehle)
Website me photos **pehle se wire ho chuki hain**. Bas apni photos `images/` folder me sahi naam se daalo.
Poori list ke liye **`PHOTOS-GUIDE.md`** kholo — simple table hai.

## ✏️ Aur kya badal sakte ho (easy)

**Phone number** — abhi `090868 87779` set hai. Badalna ho to har `.html` me find-replace:
- `919086887779` → apna number (91 ke saath, no +, no space) — WhatsApp + call dono
- `090868 87779` → jaise dikhana hai

**Address / hours** — footer me har page pe, aur `contact.html` me detail me. Text seedha badal do.

**Prices** — `services.html` aur `bridal.html` me `₹` wale numbers badal do.

**Instagram / Facebook** — footer me `href="#"` ko apne page ke link se badal do.

## 🌐 Online free me daalne ke liye (host)
Sabse aasan: **Netlify Drop** → https://app.netlify.com/drop
- Poore folder ko us page par drag-and-drop karo.
- 30 second me ek live link mil jayega (jaise `riya-makeover.netlify.app`).
- Baad me client ka apna domain (jaise `riyamakeover.in`) bhi jod sakte ho.

Ya GitHub Pages / Vercel — teeno free hain.

## Notes
- Booking form backend ke bina kaam karta hai: submit karne par client ki details ke saath WhatsApp khul jaata hai. Koi server/paisa nahi chahiye.
- Sab responsive hai — mobile, tablet, laptop teeno par sahi dikhta hai.

---
Made with ♥ — koi bhi change chahiye ho to bata dena.
