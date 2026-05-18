# Laborsuche DACH

## 1. Projektname & Kurzbeschreibung
Die Anwendung "Laborsuche DACH" ist eine Webanwendung, die auf einer Karte Einrichtungen anzeigt, bei denen man DEXA Body Composition Scans machen kann (nicht nur Knochendichte) und Einrichtungen, bei denen man eine Blutuntersuchung als Selbstzahler (ohne Überweisung) bekommt. Die Einrichtungen befinden sich im Großraum Wien. 

## 2. Lokales Setup
Das Projekt basiert auf Node.js. Für die Ausführung wird die Node-Version 20 (oder höher) empfohlen. 

Um das Projekt lokal zu installieren und den Entwicklungsserver zu starten, führt man folgende Terminal-Befehle aus:

```bash
# Abhängigkeiten installieren
npm install

# Lokalen Entwicklungsserver starten
npm run dev

# Produktionsbuild lokal erstellen
npm run build
```

Alternativ kann man das Projekt über Docker oder Docker Compose starten. Das beiliegende Dockerfile nutzt einen Multi-Stage Build, um die Applikation zu kompilieren und über einen Nginx-Webserver bereitzustellen.

### Option A: Mit Docker Compose (Empfohlen)

Falls du Docker Compose installiert hast, kannst du das Projekt einfach mit einem  Befehl bauen und starten:

```bash
# Container bauen und starten (erreichbar unter http://localhost:8080)
docker-compose up

# Alternativ im Hintergrund starten:
# docker-compose up -d

# Container stoppen
# docker-compose down
```

### Option B: Mit klassischen Docker-Befehlen

Alternativ kannst du das Image auch manuell bauen und ausführen:

```bash
# Docker Image bauen
docker build -t laborsuche-dach .

# Docker Container starten (erreichbar unter http://localhost:8080)
docker run -p 8080:80 laborsuche-dach
```

## 3. Architekturentscheidungen & Tech-Stack
Für die Umsetzung wurden folgende Technologien gewählt:

- **React + Vite:** React dient dem komponentengetriebenen Aufbau der Benutzeroberfläche. Vite wurde als Build-Tool gewählt, da es schnelle Startzeiten und effizientes Hot-Module-Replacement bietet.
- **Leaflet & React-Leaflet:** Für die interaktive Kartendarstellung wird Leaflet verwendet. Es handelt sich um eine Open-Source-Lösung, für die keine API-Keys notwendig sind und die sich gut in React integrieren lässt.
- **State-Management:** Der Zustand der Anwendung (aktiver Filter, ausgewähltes Labor) wird zentral in der Hauptkomponente über die nativen React-Hooks `useState` und `useMemo` verwaltet. Auf externe Bibliotheken wie Redux wurde zugunsten einer schlanken Architektur verzichtet.
- **JSON Datenformat:** Die Standortdaten liegen strukturiert in einer `data.json` Datei vor. Dadurch kann die Anwendung vorerst ohne separates Backend oder externe Datenbank betrieben werden.
- **Docker:** Die Containerisierung mittels Docker stellt sicher, dass die Anwendung systemunabhängig und reproduzierbar bereitgestellt werden kann.

## 4. Das Datenmodell & Die Filter-Logik
Das Datenmodell in der Datei `data.json` besteht aus einer Liste von Objekten. Jedes Objekt repräsentiert einen Anbieter und enthält Eigenschaften wie ID, Name, Kategorie (`DEXA` oder `Blutlabor`), Adresse, exakte Geokoordinaten (Latitude/Longitude) sowie Kontakt- und Preisinformationen.

**Lösung für die Kernanforderung (DEXA Body Composition):**
Um sicherzustellen, dass nur Einrichtungen angezeigt werden, die tatsächliche "Body Composition" Scans anbieten, verfügt jedes Datenobjekt über ein Array namens `services`. 
Die Filter-Logik in der Anwendung iteriert durch den Datenbestand und prüft dieses Array. Wenn der Filter für DEXA-Scans aktiv ist, wendet der Algorithmus die Bedingung `provider.services.includes('Body Composition')` an. Einrichtungen, die ausschließlich klassische Knochendichtemessungen durchführen und den Begriff "Body Composition" nicht im Services-Array hinterlegt haben, werden somit von der Anzeige ausgeschlossen.

## 5. Datenbeschaffung (Herangehensweise)
Für den Datensatz im Großraum Wien/Baden wurde folgende Herangehensweise gewählt:

1. **Recherche:** Die Adressen von Laboren und Radiologien wurden über KI-gestützte Suchmaschinen wie Grok, Perplexity, Google KI-Suche und ChatGPT ermittelt.
   - KI-Modelle können Fließtexte auf Praxis-Websites inhaltlich interpretieren. Dadurch werden auch Einrichtungen erfasst, die auf ihren Webseiten abweichende oder gleichbedeutende Begrifflichkeiten verwenden.
   - Die KI kann das Internet schnell nach Suchparametern durchsuchen und die Ergebnisse zusammenfassen.
   - Zudem lassen sich über die Ki Suchmaschinen die gerundeten Koordinaten der Einrichtungen ermitteln.
2. **Manuelle Überprüfung:** Die von der KI generierten Ergebnisse wurden anschließend stichprobenartig auf Richtigkeit überprüft.
3. **Einschränkung von klassischen Scrapern:** Ein reiner Web-Scraper stößt bei dieser Thematik oft auf Probleme, da Praxen ihre Websites sehr unterschiedlich strukturieren und in den Texten selten eindeutig zwischen Body Composition und Knochendichtemessung trennen.

**Alternative Datenbeschaffung (mit höherem Zeitaufwand):**
Um bei einer Skalierung automatisiert an Adressen zu gelangen, könnte man nach folgendem Ablauf verfahren:
- **Schritt 1 (URLs sammeln):** Automatisierter Export aller Radiologien, Orthopäden und Sportmediziner einer bestimmten Region über die Google Places API oder OpenStreetMap (Overpass API) in eine CSV-Datei.
- **Schritt 2 (Web-Scraping):** Ein Python-Skript (beispielsweise mit BeautifulSoup oder Playwright) ruft die gesammelten URLs auf und extrahiert die Texte von Unterseiten wie "Leistungen", "Vorsorge" oder "IGeL".
- **Schritt 3 (Keyword-Abgleich):** Der Text wird auf zwei Keyword-Cluster geprüft. Es müssen Begriffe aus beiden Clustern (Cluster 1: "Osteoporose", "Knochendichte"; Cluster 2: "Körperzusammensetzung", "Körperfett") vorkommen, um in die engere Auswahl zu gelangen.
- **Schritt 4 (KI-Validierung):** Die vorgefilterten Texte werden an eine LLM-API gesendet. Das Sprachmodell bewertet den Kontext und liefert ein JSON zurück (z. B. `{"knochendichte": true, "body_composition": true}`).
- **Schritt 5 (Manuelle Endkontrolle):** Die stark reduzierte Liste kann manuell geprüft werden und final in den Datensatz überführt werden.
- **Koordinatenermittlung:** Zur Bestimmung der Koordinaten könnte man die Google Maps API oder Mapbox API anbinden. Darauf wurde im aktuellen Setup verzichtet, um Registrierungsprozesse und mögliche API-Kosten zu vermeiden.

## 6. Ausblick & Erweiterungsmöglichkeiten
Für den Ausbau zu einem produktiven System mit höherer Auslastung empfehlen sich folgende Architektur- und Funktionserweiterungen:

- **Migration auf eine PostgreSQL/PostGIS Datenbank:** Wenn die Anwendung auf den gesamten DACH-Raum skaliert, ist der Umstieg auf eine Datenbank sinnvoll, um relationale Datenhaltung und aufwendige Geodaten-Abfragen (wie z. B. eine Umkreissuche) besser durchzuführen zu können.
- **Automatisierter Scraping-Ansatz (Python):** Die zuvor beschriebene Methode der automatisierten Datengewinnung lässt sich als monatlich ausführendes Skript implementieren, um Änderungen auf Praxiswebseiten für alle Regionen regelmäßig zu erfassen.
- **Marker-Clustering:** Bei vielen Anbietern auf der Karte gibt es Probleme mit der Übersichtlichkeit. Ein Clustering-Modul für Leaflet würde nah beieinanderliegende Marker beim Herauszoomen zusammenfassen und somit die Performance sowie die Benutzererfahrung verbessern.
- **Geocoding von Adressen:** Eine API-Anbindung zur Umwandlung von Straßenadressen in geografische Koordinaten (Geocoding) würde den manuellen Aufwand bei der Datenpflege neuer Labore reduzieren.
- **Datenvalidierung und Duplikat-Erkennung:** Beim Import neuer Adressen könnte ein Skript prüfen, ob Namen, Telefonnummern oder gleiche Adressen bereits vorliegen, um Dubletten im Datenbestand zu verhindern.
- **Docker-Setup Erweiterung:** Das bisher implementierte Frontend-Docker-Setup kann auf ein vollständiges `docker-compose`-Setup erweitert werden, das zukünftig auch Backend-Services und Datenbanken einschließt, um das gesamte System mit einem einzigen Befehl lokal oder auf dem Server zu starten.
- **Weitere optimierung des Designs der Anwendung für mobile Geräte bei mehr Zeit.
