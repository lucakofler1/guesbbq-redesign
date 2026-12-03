gue`s BBQ – Website Redesign (Testversion)
==========================================

Öffnen: einfach index.html im Browser doppelklicken.

Aufbau
- index.html      → komplette Onepager-Seite (Angebot, Galerie, BBQ-Lounge, Grillseminare/Termine, Pick Up, Partner, Kontakt)
- impressum.html  → Impressum
- css/style.css   → Design (Farben ganz oben unter :root änderbar)
- js/main.js      → Menü, Animationen, Glut-Partikel, Bildergalerie (Lightbox), Formulare

Hinweise
- Bilder werden aktuell direkt von der bestehenden WordPress-Seite geladen (Internet nötig).
  Für den Livegang die Bilder in einen Ordner "img/" legen und die Links in index.html ersetzen.
- Formulare öffnen in der Testversion das E-Mail-Programm mit vorausgefüllter Nachricht an office@guentherkofler.at.
  Für echten Versand: z. B. Formspree/Netlify Forms oder PHP-Mailer beim Hoster einbinden.
- Impressum vor dem Livegang um Pflichtangaben ergänzen (Inhaber, UID, Gewerbebehörde usw. – siehe Kommentar in impressum.html).
- Seminartermine stehen in index.html im Abschnitt "GRILLSEMINARE" (Termin-Karten + Auswahlfeld im Formular).
