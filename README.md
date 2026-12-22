# Spielezauber

Kleine Spielesammlung für Kinder mit Sternen zum Sammeln. Enthalten: **Pixel-Malen** (93 Figuren in Reihen: Animiert, Tiere, Meer, Essen, Weihnachten, Natur & Wetter, Fahrzeuge, Niedlich; mit Schattierung, 11 bewegen sich nach dem Ausmalen), **Farbenzauber** (Malen nach Zahlen), **Malbuch** (frei ausmalen mit Füllen, Stift, Zauberstift = dicker Pinsel, der überall die richtige Farbe malt, und Radierer), **Farben sortieren** (150 Level mit Korken, versteckten Farben, Schlossflasche, ab 73 Holzkiste und Steinflaschen), **Blocks** (100 Level: Klötze durch den passenden Ausgang schieben, ohne Zeit; ab 21 Eis-Ausgänge, ab 41 eingefrorene Klötze, ab 51 Schloss und Schlüssel; Rakete und Eispistole als begrenzte Joker), **Wörtersuche** (20 Level mit je 3 Runden, 5×5 bis 8×8, ab Level 6 schräg) , **Rechnen** (8 Stufen: Plus/Minus bis 10 und 20, Zehner, bis 100, Einmaleins) und **Uhrzeit** (5 Stufen, Zeiger einstellen oder aus 4 Antworten wählen, mit Vorlesen).

## Farbenzauber

Malen nach Zahlen für Kinder: Farbe antippen und einfach mit dem Finger drüberwischen. Nur die Felder mit der passenden Zahl färben sich. Das Bild hat dicke Umrisse, die Flächen sind in unterschiedlich große, schräge Felder mit Zahl aufgeteilt.

- Eigene Fotos machen oder Bilder laden, umgewandelt mit 8 bis 20 Farben (Schieber = Schwierigkeit)
- 36 fertige Motive: Weihnachten (8, von einfach bis Szene), Szenen (Unterwasserwelt, Hunde, Bauernhof, Garten, Stadt, Weltall), Tiere, Zoo, Meer, Fahrzeuge, Natur
- Zwei Finger zum Zoomen, dicker/dünner Pinsel
- Feuerwerk, wenn das Bild fertig ist, und Bild teilen
- Fortschritt bleibt auf dem Gerät gespeichert

## Nur spielen (GitHub Pages)
Der Ordner `docs/` ist die komplette App. Über GitHub Pages läuft sie ohne Server, nur „Unsere Bilder“ (gemeinsame Bilder) gibt es dort nicht.

## Zu Hause auf Proxmox (mit gemeinsamen Bildern)
In einem LXC oder einer VM mit Docker:

```
git clone https://github.com/<dein-name>/farbenzauber.git
cd farbenzauber
docker compose up -d --build
```

Dann im Browser `http://<IP-des-Containers>:8080` öffnen. Ohne Docker geht auch: Node 18+ installieren und `node server.js` starten.

Bilder, die mit „Für alle speichern“ hochgeladen werden, landen im Ordner `data/` und erscheinen auf allen Geräten unter „Unsere Bilder“. Unterwegs per Tailscale erreichbar.

## Aufs iPhone/iPad
Link in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
