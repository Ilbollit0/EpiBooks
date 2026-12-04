# EpiFilm

Progetto settimanale EPICODE FS0326 · React (W9D5): la pagina "TV Shows" di Netflix ricreata in React con React Bootstrap.

Le gallerie (Harry Potter, Avengers, Star Wars) sono un unico componente `Gallery` riutilizzato: ognuna riceve il titolo e la ricerca tramite props e scarica i film da [OMDb](https://www.omdbapi.com/) in `componentDidMount`, con spinner durante il caricamento e messaggio in caso di errore.

## Avvio

```bash
npm install
npm run dev
```

## Variabili d'ambiente

Copia `.env.example` in `.env` e inserisci le chiavi, poi **riavvia** `npm run dev` (Vite legge `.env` solo all'avvio):

- `VITE_OMDB_KEY`: la tua chiave gratuita di OMDb (https://www.omdbapi.com/apikey.aspx)
- `VITE_API_TOKEN`: il tuo token personale di striveschool-api (https://striveschool-api.herokuapp.com/), per le recensioni

Il file `.env` è nel `.gitignore`: non va mai caricato su Git.

## Script

- `npm run dev`: server di sviluppo su http://localhost:5173
- `npm run build`: build di produzione in `dist/`
- `npm run preview`: anteprima della build
- `npm run lint`: controllo del codice con oxlint
