# Smarttracker

Eine modulare Produktivitäts-Plattform mit Premium-Glassmorphismus-Design, gebaut mit **React**, **Vite** und **TailwindCSS**.

---

## Inhaltsverzeichnis

- [Überblick](#überblick)
- [Features](#features)
- [Tech-Stack](#tech-stack)
- [Projektstruktur](#projektstruktur)
- [Installation & Starten](#installation--starten)
- [Walkthrough](#walkthrough)
  - [Hub](#hub)
  - [Finanztracker](#finanztracker)
  - [Aufgabenplaner](#aufgabenplaner)
- [Dark Mode](#dark-mode)
- [Datenhaltung](#datenhaltung)

---

## Überblick

Smarttracker ist eine Single-Page-Application, die verschiedene Produktivitäts-Module über einen zentralen **Hub** zugänglich macht. Aktuell sind zwei Module verfügbar:

| Modul | Beschreibung |
|---|---|
| **Finanztracker** | Einnahmen & Ausgaben verwalten, wiederkehrende Buchungen, Kategorie-Charts und Trend-Analysen |
| **Aufgabenplaner** | Todos mit Prioritäten, Kalenderansicht, wiederkehrende Aufgaben (täglich/wöchentlich/monatlich) |

Die Architektur ist darauf ausgelegt, weitere Module einfach hinzuzufügen.

---

## Features

### Finanztracker
- Ausgaben und Einnahmen erfassen mit Titel, Betrag, Kategorie und Datum
- Wiederkehrende Buchungen (Abos), die automatisch jeden Monat gebucht werden
- Dashboard mit Bilanz-Übersicht und Ausgaben/Einnahmen-Ratio
- Trend-Charts (wöchentlich, monatlich, jährlich) via **Recharts**
- Kategorie-Verteilung als Kreisdiagramm
- Inline-Bearbeitung und Löschen von Einträgen

### Aufgabenplaner
- Todos erstellen mit Titel, Kategorie, Datum und Priorität (hoch/mittel/niedrig)
- Wiederkehrende Aufgaben: täglich, wöchentlich, monatlich
- Kalenderansicht mit Monatsnavigation
- Dashboard mit Tages-Übersicht und anstehenden Aufgaben
- Farbcodierung nach Priorität
- Sortierung: offene zuerst, dann nach Datum und Priorität

### Allgemein
- Dark Mode / Light Mode (System-Präferenz als Default)
- Glassmorphismus-UI mit animierten Mesh-Hintergründen
- Smooth Transitions und Micro-Animationen
- Vollständig responsive (Mobile bis Desktop)
- Alle Daten lokal im Browser gespeichert (LocalStorage)

---

## Tech-Stack

| Technologie | Version | Zweck |
|---|---|---|
| [React](https://react.dev) | 18.2 | UI-Framework |
| [Vite](https://vitejs.dev) | 5.1 | Build-Tool & Dev-Server |
| [TailwindCSS](https://tailwindcss.com) | 3.4 | Utility-first CSS |
| [Recharts](https://recharts.org) | 2.12 | Datenvisualisierung |
| [Lucide React](https://lucide.dev) | 0.344 | Icons |

---

## Projektstruktur

```
expense-tracker/
├── index.html              # HTML-Einstiegspunkt
├── package.json            # Dependencies & Scripts
├── vite.config.js          # Vite-Konfiguration
├── tailwind.config.js      # Tailwind-Konfiguration (Dark Mode: selector)
├── postcss.config.js       # PostCSS mit Tailwind & Autoprefixer
├── src/
│   ├── main.jsx            # React-Einstiegspunkt (render + mesh-bg)
│   ├── App.jsx             # Root-Komponente (Routing + Dark Mode Toggle)
│   ├── index.css           # Globale Styles, Glass-Utilities, Animationen
│   ├── modules/
│   │   ├── FinanceTracker.jsx  # Finanztracker-Modul (State & CRUD)
│   │   └── TodoTracker.jsx     # Aufgabenplaner-Modul (State & CRUD)
│   └── components/
│       ├── MainHub.jsx         # Hub-Startseite mit Modul-Karten
│       ├── GlassCard.jsx       # Wiederverwendbare Glass-Panel-Komponente
│       ├── ModuleHeader.jsx    # Modul-Header mit Zurück-Button
│       ├── Sidebar.jsx         # Sidebar-Navigation (Finanztracker)
│       ├── DashboardOverview.jsx   # Bilanz-Dashboard
│       ├── ExpenseForm.jsx     # Ausgaben-Formular
│       ├── ExpenseList.jsx     # Ausgaben-Liste mit Edit/Delete
│       ├── ExpenseChart.jsx    # Ausgaben-Kreisdiagramm
│       ├── IncomeForm.jsx      # Einnahmen-Formular
│       ├── IncomeList.jsx      # Einnahmen-Liste mit Edit/Delete
│       ├── IncomeChart.jsx     # Einnahmen-Kreisdiagramm
│       ├── ExpenseTrendChart.jsx   # Trend-Analyse (Woche/Monat/Jahr)
│       └── todo/
│           ├── TodoSidebar.jsx     # Sidebar-Navigation (Aufgabenplaner)
│           ├── TodoDashboard.jsx   # Todo-Dashboard mit Tages-Übersicht
│           ├── TodoForm.jsx        # Todo-Formular (inkl. Recurring)
│           ├── TodoList.jsx        # Todo-Liste mit Toggle/Delete
│           └── TodoCalendar.jsx    # Monats-Kalenderansicht
└── dist/                   # Production-Build (generiert)
```

---

## Installation & Starten

### Voraussetzungen

- [Node.js](https://nodejs.org) ≥ 18
- npm (kommt mit Node.js)

### 1. Repository klonen

```bash
git clone <repository-url>
cd expense-tracker
```

### 2. Dependencies installieren

```bash
npm install
```

### 3. Development-Server starten

```bash
cd /Users/florentinvesper/.gemini/antigravity/scratch/expense-tracker

npm run dev
```

Die App ist dann erreichbar unter **http://localhost:5173** (oder dem Port, den Vite anzeigt).

### 4. Production-Build erstellen (optional)

```bash
npm run build
```

Der Build landet im `dist/`-Ordner.

### 5. Production-Build lokal testen (optional)

```bash
npm run preview
```

---

## Walkthrough

### Hub

Die App startet mit dem **Smarttracker Hub** — einer Übersicht aller verfügbaren Module. Jedes Modul wird als Karte mit Gradient-Header, Icon und Beschreibung dargestellt. Klick auf eine Karte öffnet das jeweilige Modul mit einer sanften Scale-Animation.

```
App.jsx
  └── activeModule === null  →  MainHub.jsx
  └── activeModule === 'finance'  →  FinanceTracker.jsx
  └── activeModule === 'todo'  →  TodoTracker.jsx
```

### Finanztracker

Das Finanztracker-Modul hat vier Bereiche, zugänglich über die Sidebar:

| Tab | Inhalt |
|---|---|
| **Dashboard** | Bilanz-Übersicht (Einnahmen − Ausgaben), Fortschrittsbalken, Trend-Chart |
| **Statistiken** | Kreisdiagramme für Einnahmen- und Ausgaben-Kategorien |
| **Einnahmen** | Formular zum Erfassen + Liste aller Einnahmen (bearbeitbar, löschbar) |
| **Ausgaben** | Formular zum Erfassen + Liste aller Ausgaben (bearbeitbar, löschbar) |

**Wiederkehrende Buchungen:** Beim Erstellen einer Ausgabe/Einnahme kann die Checkbox „Monatlich wiederkehrend" aktiviert werden. Die App bucht diese dann automatisch am Anfang jedes neuen Monats.

**State-Flow:**
1. `FinanceTracker.jsx` hält den gesamten State (expenses, incomes, subscriptions)
2. Daten werden per `useEffect` in den `localStorage` synchronisiert
3. Beim App-Start werden gespeicherte Daten aus dem `localStorage` geladen
4. CRUD-Operationen fließen über Props in die Kind-Komponenten

### Aufgabenplaner

Das Aufgabenplaner-Modul hat vier Bereiche:

| Tab | Inhalt |
|---|---|
| **Dashboard** | Statistik-Karten (offen, erledigt, heute fällig), Aufgaben für heute |
| **Hinzufügen** | Formular zum Erstellen neuer Todos mit Priorität und Recurring |
| **Kalender** | Monats-Kalenderansicht mit Aufgaben pro Tag |
| **Alle Todos** | Vollständige sortierte Liste aller Aufgaben |

**Wiederkehrende Aufgaben:** Todos können als täglich, wöchentlich oder monatlich wiederkehrend markiert werden. Die App erstellt automatisch neue Instanzen basierend auf dem Wochentag/Monatstag der ursprünglichen Aufgabe.

**Prioritäts-System:**
- **Hoch** → Rot (border-left Akzent)
- **Mittel** → Gelb/Orange
- **Niedrig** → Grün

---

## Dark Mode

Der Dark Mode kann über den Button oben rechts (Sonne/Mond-Icon) umgeschaltet werden. Beim ersten Besuch wird die System-Präferenz des Betriebssystems übernommen. Die Auswahl wird im `localStorage` unter dem Key `theme` gespeichert.

Die Implementierung nutzt eine CSS-Klasse (`dark`) auf dem `<html>`-Element in Kombination mit Tailwinds `darkMode: 'selector'`-Strategie.

---

## Datenhaltung

Alle Daten werden ausschließlich im **LocalStorage** des Browsers gespeichert — es gibt kein Backend. Die verwendeten Keys:

| LocalStorage Key | Inhalt |
|---|---|
| `expenses` | Array aller Ausgaben |
| `incomes` | Array aller Einnahmen |
| `subscriptions` | Array wiederkehrender Ausgaben-Vorlagen |
| `incomeSubscriptions` | Array wiederkehrender Einnahmen-Vorlagen |
| `lastProcessedMonth` | Letzter Monat, in dem Recurring-Buchungen verarbeitet wurden |
| `todos` | Array aller Aufgaben |
| `recurringTodos` | Array wiederkehrender Aufgaben-Vorlagen |
| `todosLastProcessed` | Letztes Datum, an dem Recurring-Todos verarbeitet wurden |
| `theme` | `'dark'` oder `'light'` |

> **Hinweis:** Das Löschen der Browser-Daten setzt alle gespeicherten Einträge zurück.
