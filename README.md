# কেশবপুর প্যাথলজি

`keshabpurpathology.com`-এর স্ট্যাটিক ওয়েবসাইট। বিল্ড কমান্ড নেই। ফাইলগুলো যেমন আছে তেমনই পাবলিশ হয়।

সাইটের মানচিত্র [BLUEPRINT.md](BLUEPRINT.md)-এ। পেজ, সেকশন বা ছবি বদলালে ব্লুপ্রিন্টও একসাথে বদলাতে হয়।

প্রতিদিন কয়েক হাজার ভিজিটরের জন্য **Cloudflare Pages** ব্যবহার করুন। কোড GitHub-এ থাকবে, সাইট চলবে Cloudflare-এর CDN-এ — বাংলাদেশ থেকে পেজ দ্রুত খোলে, ফ্রি প্ল্যানে ব্যান্ডউইথ আনলিমিটেড, কাস্টম ডোমেইনে ফ্রি SSL। একই ফাইল GitHub Pages-এও চলে, সেটা বিকল্প।

## প্রকাশের আগে `js/site-data.js` বদলান

খালি রাখা তথ্য সাইটে ভুয়া নম্বর বা দাম হিসেবে বসানো হয়নি। ঠিকানা ও ডিজিএইচএস কোড `10039539` বসানো আছে।

- `phoneDisplay` — যেভাবে নম্বর দেখাবেন, যেমন `০১৭১২-৩৪৫৬৭৮`
- `phoneTel` — কলের জন্য, যেমন `01712345678`
- `whatsapp` — `01` দিয়ে শুরু হলেই হয়
- `address` — পুরো ঠিকানা। এখন: হসপিটাল রোড, কেশবপুর বাজার, কেশবপুর, যশোর-৭৪৫০
- `hours` — ফাইলের ওপরের মন্তব্যে উদাহরণ আছে। শুক্রবার আলাদা হলে আলাদা সারি দিন
- `payments` — চালু মাধ্যম, যেমন `["ক্যাশ", "বিকাশ", "নগদ"]`। খালি থাকলে সাইটে পেমেন্টের নাম দেখায় না
- `license`, `licenseCategory`, `licenseExpiry` — লাইসেন্সের কাগজ থেকে
- `officer` — তথ্য কর্মকর্তার `name`, `phone`, `image`। নাম ও মোবাইল দুটোই লাগে
- `mapLink` — Google Maps-এর শেয়ার লিংক (ল্যাবের নিজের পিন)
- `mapEmbed` — Maps-এ Share → Embed a map, iframe-এর `src` লিংক
- `pathologist.name` ও `pathologist.degrees` — না জানলে খালি রাখুন
- `doctors` — `name`, `degrees`, `bmdc`, `schedule`, `specialty`। নম্বর বা ডিগ্রি না জানলে খালি রাখুন। সিরিয়াল WhatsApp-এ যায়
- `established`, `email` — থাকলে বসান
- `categories` — ল্যাবে যে পরীক্ষা হয় না, সেটা মুছে দিন। `prep` প্রস্তুতির লাইন। এক্স-রে বা ইসিজি কেবল অনুমোদন থাকলে যোগ করুন
- `packages` — প্যাকেজের `price` নিজস্ব ফি হলে তবেই

দাম শুধু তখনই লিখুন যখন সেটা প্রতিষ্ঠানের নিজস্ব ফি। উদাহরণ: `{ name: "সিবিসি (CBC)", price: "৩০০ টাকা" }`। `price` না দিলে দাম দেখায় না। বাজারদর বসাবেন না।

ফন্ট সিস্টেম ডিফল্ট (`system-ui`)। কাস্টম ফন্ট ফাইল নেই।

## লোকাল দেখা

প্রজেক্ট ফোল্ডারে:

```
python -m http.server 8080
```

তারপর ব্রাউজারে `http://localhost:8080`।

## Cloudflare Pages

1. এই ফোল্ডার GitHub-এ পুশ করুন।
2. [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → Connect to Git।
3. Framework preset: **None**। Build command খালি। Build output directory: `/`।
4. Custom domains-এ `keshabpurpathology.com` এবং `www.keshabpurpathology.com` যোগ করুন।
5. ডোমেইন রেজিস্ট্রারে Cloudflare যে নেমসার্ভার দেয়, সেটা বসান।

এরপর `main` ব্রাঞ্চে পুশ করলে সাইট নিজে আপডেট হবে।

## GitHub Pages (বিকল্প)

1. রিপো → Settings → Pages → Deploy from a branch → `main` → `/ (root)`।
2. Custom domain-এ `keshabpurpathology.com` লিখুন। রিপোতে `CNAME` ফাইল আছে।
3. ডোমেইনের DNS-এ চারটি A রেকর্ড দিন: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`। `www`-এর জন্য CNAME `username.github.io`।

GitHub Pages-এর মাসিক ব্যান্ডউইথ সীমা আছে। নিয়মিত ভিজিটরের জন্য Cloudflare Pages রাখুন।
