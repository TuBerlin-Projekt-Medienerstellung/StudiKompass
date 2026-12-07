# NAVIS - Entwickelt von Studierenden, für Studierende

NAVIS ist eine moderne PWA - ohne Logs und Tracking, die sowohl auf Desktop-Geräten als auch auf mobilen Endgeräten vollumfänglich nutzbar ist. 
NAVIS bietet eine visuelle Semesterplanungsfunktion mit Drag-and-Drop, eine Modulsuche innerhalb deines gewählten Studiengangs, passend zu deiner StuPO, und des gesamten Modulangebots der TU. Du studierst nicht (nur) an der TU? Du kannst eigene Module/Jobs erstellen und eintragen. Eine Übersicht deiner Einträge, wie Noten, ECTS und Lernfortschritt, kannst du außerdem in deinem Dashboard einsehen.
Und zur Unterstützung kannst du das Feedback anderer Studierender bei der Modulbewertung anschauen. 

Gibt es unangemessene Kommentare? Melde sie direkt über NAVIS und ein Admin wird sich diese ansehen und gegebenenfalls löschen und den Nutzer verwarnen. Schau dir für mehr Informationen unsere Richtlinien an: [Policy](https://studi-kompass-eta.vercel.app/auth/sign-up).

Weitere Probleme? Wende dich direkt an unsere Projektmaintainerin oder erstelle einen GitHub-Issue in diesem Repo: [Issue erstellen](https://github.com/TuBerlin-Projekt-Medienerstellung/StudiKompass/issues).

### Kontakt:

-	Tech Lead & Full-Stack: annaglavatska.dev@gmail.com

---

## Tech Stack

Wir nutzen moderne Technologien für eine schnelle Performance und eine sichere Datenverwaltung:

* **Frontend:** TypeScript, Next.js (App Router & Server Actions), React, Tailwind CSS, Fuse.js, `dnd-kit`
* **Backend & Datenbank:** Supabase (PostgreSQL, RLS, Storage, Realtime), TU Berlin MOSES-API Endpoints
* **ML & Async ETL-Pipeline:** Python (`asyncio`, `httpx`, Multi-Threading), PyTorch, `sentence-transformers`, KeyBERT, Wikidata (SPARQL), Docker
* **Hosting & DevOps:** Vercel, GitHub Actions (CI/CD)

### Mehr Informationen: [Dokumentation](./Dokumentation_Projekt_Medienerstellung.pdf)

---

## 📁 Projektstruktur

```
StudiKompass/
├── .github/workflows/ # CI/CD-Workflows (ETL-Pipeline & Supabase Keep-Alive)
├── app/              # Next.js App Router
├── components/       # Wiederverwendbare (UI-)Komponenten
├── constants/        # Statische Navigationsdaten und App-Konstanten
├── lib/              # Supabase-Client/Admin, Hilfsfunktionen
├── public/           # Statische Assets und PWA
├── scripts/          # Asynchrone Python-ETL/ML-Pipeline
├── Dockerfile
└── Dokumentation_Projekt_Medienerstellung.pdf
```
---

## Haftungsausschluss

NAVIS ist ein unkommerzielles studentisches Projekt, das im Rahmen des Moduls "Projekt Medienerstellung" im Sommersemester 2026 an der Technischen Universität Berlin entwickelt wurde. Das Ziel war, ein Werkzeug für Studierende an der TUB zu entwickeln, das die Planung und Navigation durch den Studiengangsverlauf erleichtert.

---

## Lizenz

Copyright © 2026 [NAVIS Contributors](https://github.com/TuBerlin-Projekt-Medienerstellung/StudiKompass/graphs/contributors?all=1) – Alle Rechte vorbehalten. Details siehe [LICENSE](./LICENSE).
