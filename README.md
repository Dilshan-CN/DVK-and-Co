# DVK and Co. — Website

A prototype website for DVK and Co., Advocates, Bengaluru. Built with React 18 + Vite.

---

## Quick start

```bash
cd dvk-and-co
npm install
cp .env.example .env     # then edit .env
npm run dev
```

The dev server runs at **http://localhost:5173**.

---

## Setting the Google Apps Script endpoint

The appointment form submits to a Google Apps Script Web App that emails the advocate and appends a row to a Google Sheet.

**Steps:**

1. In Google Sheets, create a new sheet (any name).
2. Open **Extensions → Apps Script** and paste the script below.
3. Click **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the deployment URL.
5. In your `.env` file, set:
   ```
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
6. Restart `npm run dev`.

**Apps Script template:**

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Submitted At','Name','Email','Phone',
        'Matter Type','Preferred Date','Preferred Time','Message','Source'
      ]);
    }

    sheet.appendRow([
      data.submittedAt, data.name, data.email, data.phone,
      data.matterType, data.preferredDate, data.preferredTime,
      data.message, data.source
    ]);

    MailApp.sendEmail({
      to: 'YOUR_EMAIL@example.com',   // ← replace with advocate's email
      subject: 'New appointment request — DVK and Co.',
      body:
        'Name: ' + data.name + '\n' +
        'Email: ' + data.email + '\n' +
        'Phone: ' + data.phone + '\n' +
        'Matter: ' + data.matterType + '\n' +
        'Date: ' + data.preferredDate + '\n' +
        'Time: ' + data.preferredTime + '\n\n' +
        data.message + '\n\n' +
        'Submitted: ' + data.submittedAt
    });

    return ContentService.createTextOutput('OK');
  } catch (err) {
    return ContentService.createTextOutput('Error: ' + err.message);
  }
}
```

> Because the form uses `mode: "no-cors"`, the browser cannot read the response body. The form shows success as long as the fetch completes without a network error. Test your endpoint separately using Apps Script's built-in test runner.

---

## Replacing placeholder images

The `src/assets/images/` folder contains neutral grey placeholder files. Replace each with a real photograph of the **same filename**:

| File | Subject | Mood |
|---|---|---|
| `hero-1.jpg` | Courthouse columns | Muted, overcast, monumental |
| `hero-2.jpg` | Law library interior | Warm, editorial |
| `hero-3.jpg` | City skyline at dusk | Desaturated, calm |
| `hero-4.jpg` | Hands on a legal document | Close, quiet |
| `hero-5.jpg` | Court building corridor with light | Architectural, still |
| `band-1.jpg` | Colonnade or civic building (wide) | Converging perspective |
| `band-2.jpg` | Open law books, natural window light | Textural, editorial |
| `portrait-placeholder.jpg` | Advocate portrait | Professional, neutral background |

**Recommended sources (free licence):**
- [Unsplash](https://unsplash.com) — search "courthouse", "law library", "legal documents", "architecture colonnade"
- [Pexels](https://pexels.com) — same search terms

**Guidelines:**
- Minimum 1920 × 1080 px for hero/band images; 480 × 640 px for portrait.
- Avoid: people smiling at the camera, handshake clichés, gavel on desk, scales of justice, AI-generated imagery.
- Muted, desaturated, documentary feel. Photography does the visual work.
- Update `alt` text for each image in `src/data/heroImages.js`.

---

## Editing placeholder content

All editorial content lives in `src/data/`. Each file is plain JavaScript.

| File | Contents |
|---|---|
| `src/data/people.js` | Advocate profile, education, enrolment, courts, associate cards |
| `src/data/capabilities.js` | Practice area titles, descriptions |
| `src/data/achievements.js` | Representative matters, recognitions, publications, stats |
| `src/data/heroImages.js` | Hero slide captions and image paths |

Items marked **[Placeholder]** must be verified with the advocate before publication. Do not publish invented case names, award names, bar council numbers, or credentials.

---

## Disclaimer

The disclaimer text in `src/components/DisclaimerModal/DisclaimerModal.jsx` contains placeholder wording. **The advocate must review and confirm the final wording** before the site is published, particularly in relation to Bar Council of India rules on advertising and solicitation.

---

## Project structure

```
dvk-and-co/
├─ index.html
├─ vite.config.js
├─ .env.example
├─ public/
│  └─ favicon.svg
└─ src/
   ├─ main.jsx
   ├─ App.jsx               router + disclaimer state
   ├─ config.js             ENDPOINT export (reads VITE_APPS_SCRIPT_URL)
   ├─ data/                 people.js  capabilities.js  achievements.js  heroImages.js
   ├─ assets/images/        hero-1..5.jpg  band-1..2.jpg  portrait-placeholder.jpg
   ├─ styles/               tokens.css  base.css  layout.css
   ├─ components/           Header  Footer  HeroSlideshow  ParallaxBand
   │                        PageHeader  SectionHeading  PersonCard
   │                        CapabilityList  AchievementRow
   │                        AppointmentForm  DisclaimerModal  Reveal
   ├─ hooks/                useInterval.js  useScrollOffset.js
   └─ pages/                Home  People  Capabilities  Achievements  BookAppointment
```

---

## Build for production

```bash
npm run build
```

Output is in `dist/`. Deploy to any static host (Netlify, Vercel, GitHub Pages, Firebase Hosting).

---

## Accessibility

- Semantic HTML throughout (`header`, `nav`, `main`, `section`, `footer`, `aside`).
- Skip-to-content link.
- All form fields have associated `<label>` elements.
- Focus rings: 2 px navy outline, 2 px offset.
- Colour contrast meets WCAG AA.
- `prefers-reduced-motion` respected in hero slideshow, parallax, and reveal animations.

---

© 2026 DVK and Co.
