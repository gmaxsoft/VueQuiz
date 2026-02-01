# Vue Quiz - Interaktywna Aplikacja Quizowa

Aplikacja quizowa zbudowana w Vue.js 3 z wykorzystaniem Vite, Vue Router, Pinia i Open Trivia DB API.

## Funkcjonalności

- **Strona startowa** – formularz wyboru kategorii, trudności i liczby pytań (5–20)
- **Strona quizu** – pojedyncze pytania z 4 opcjami, timer 30 sekund na pytanie
- **Strona wyników** – podsumowanie punktów, lista pytań z poprawnymi i wybranymi odpowiedziami
- **System punktów** – łatwe: 1 pkt, średnie: 2 pkt, trudne: 3 pkt
- **Animacje przejść** między pytaniami i stronami
- **Responsywność** – działanie na mobile i desktop

## Technologie

- Vue.js 3 (Composition API)
- Vite
- Vue Router 4
- Pinia
- Axios
- Tailwind CSS

## Uruchomienie

```bash
# Instalacja zależności
npm install

# Serwer deweloperski
npm run dev

# Build produkcyjny
npm run build

# Podgląd buildu
npm run preview
```

## Struktura projektu

```
src/
├── components/     # Komponenty reużywalne (Question, Timer, Score)
├── views/          # Widoki stron (StartView, QuizView, ResultsView)
├── stores/         # Pinia store (quiz)
├── router/         # Konfiguracja Vue Router
├── utils/          # Funkcje pomocnicze (dekodowanie HTML, shuffle)
└── assets/         # Style globalne
```

## GitHub Actions

- **CI** (`.github/workflows/ci.yml`) – uruchamiany przy push i PR na `main`/`master`: instalacja zależności i build.
- **Deploy** (`.github/workflows/deploy.yml`) – deploy na Netlify przy push na `main`/`master`.

### Konfiguracja deployu Netlify

Dodaj sekrety w ustawieniach repozytorium (Settings → Secrets and variables → Actions):

- `NETLIFY_AUTH_TOKEN` – token z [Netlify](https://app.netlify.com/user/applications#personal-access-tokens)
- `NETLIFY_SITE_ID` – ID strony (Site settings → General → Site details)

## Deploy

Aplikacja jest gotowa do deployu na Netlify lub Vercel. W katalogu głównym znajduje się `netlify.toml` z konfiguracją dla Netlify.
