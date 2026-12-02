# Tamil Wedding Invitation — Updated

## Run
```bash
npm install
npm run dev
```

## Add your media files in `public/assets/` using these exact names
- `couple-photo.jpg` — common photo of bride and groom
- `wedding-audio.mp3` — background music after the temple doors open
- `door-opening.mp3` — optional temple-door sound effect when OPEN is clicked
- `invitation-bg.png` — already included; your supplied green/gold invitation background

The door sound is optional. If you do not add it, the doors still animate. Main wedding music starts after the door-opening sequence. Browsers require a user gesture before audio can play.

## Invitation pages
Use the bottom menu to revisit pages:
1. அழைப்பிதழ்
2. மணமக்கள்
3. நிகழ்ச்சிகள்
4. மணமகன் வீட்டார்
5. மணமகள் வீட்டார்
6. அழைப்போர்
7. இடம்

Each page has a page-turn animation and Previous/Next controls.

## Update names, relatives, dates and links
Edit `src/data/invitationData.js`. The legible names from the two supplied invitation images have been entered in grouped lists. Please verify Tamil spelling and any clipped/unclear characters from the original print before publishing; do not treat uncertain OCR-like readings as confirmed.

## Build
```bash
npm run build
```
Deploy the `dist/` folder to Vercel.
