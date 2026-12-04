// Unico punto del progetto in cui si leggono URL e token.
// Il token si inserisce nel file .env (vedi .env.example), mai nel codice.
// Vite legge .env solo all'avvio: dopo averlo modificato riavvia npm run dev.
// GET    COMMENTS_URL + asin -> recensioni di un libro
// POST   COMMENTS_URL        -> nuova recensione { comment, rate, elementId }
// DELETE COMMENTS_URL + _id  -> elimina una recensione
export const COMMENTS_URL =
	'https://striveschool-api.herokuapp.com/api/comments/';

export const TOKEN = import.meta.env.VITE_API_TOKEN;

export const authHeaders = () => ({
	Authorization: `Bearer ${TOKEN}`,
});

// OMDb (https://www.omdbapi.com/): la chiave va in VITE_OMDB_KEY nel file .env
// omdbUrl({ s: 'Harry Potter' }) -> https://www.omdbapi.com/?apikey=...&s=Harry+Potter
export const OMDB_URL = 'https://www.omdbapi.com/';

export const OMDB_KEY = import.meta.env.VITE_OMDB_KEY;

export const omdbUrl = (params) =>
	`${OMDB_URL}?${new URLSearchParams({ apikey: OMDB_KEY, ...params })}`;

// OMDb risponde 200 anche quando non trova nulla: l'errore è nel campo Response
export const checkOmdb = (data) => {
	if (data.Response === 'False') throw new Error(data.Error);
	return data;
};
