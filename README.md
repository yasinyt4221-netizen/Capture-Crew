# Capture Crew

Static website for Capture Crew, designed as an edit deck: the hero reel plays on the deck's screen (switch channels with the keys and knob), six reels in a scrolling rail, founders and crew, and a services board whose lit keys are copied into the Instagram DM message.

## Local Preview

```bash
python -m http.server 4173
```

Open `http://localhost:4173/`.

## WhatsApp booking

The WhatsApp keys are wired but hidden until a number is set. In `script.js`, set `WHATSAPP_NUMBER` to the full number with country code, digits only (for example `"919800000000"`). The keys then appear and open WhatsApp with the selected services pre-filled.
