import { Component } from 'react';
import { Col, Row } from 'react-bootstrap';
import { OMDB_KEY, checkOmdb, omdbUrl } from '../config';
import Loading from './Loading';
import ErrorAlert from './ErrorAlert';

// Colonne per ogni vista (xs telefono ... lg desktop). Bootstrap arriva
// al massimo a 6 colonne per riga (row-cols-6), per questo small = 6.
// Mostro tanti film quante colonne su desktop, così resta una riga sola.
const columns = {
	large: { xs: 1, sm: 2, md: 3, lg: 4 },
	small: { xs: 2, sm: 3, md: 4, lg: 6 },
};

// Una riga di locandine: lo stesso componente si usa per ogni saga e per
// la ricerca. Props: title (titolo), query (ricerca su OMDb), view ('large'/'small'),
// onSelect (clic su una locandina → apre i dettagli)
class Gallery extends Component {
	state = {
		movies: [],
		isLoading: true,
		fetchError: null,
	};

	controller = null; // Per annullare la richiesta se il component viene smontato

	getMovies = async () => {
		// Annullo l'eventuale ricerca precedente e ne creo una nuova: in sviluppo
		// StrictMode monta, smonta e rimonta il component, e un controller già
		// annullato bloccherebbe la fetch
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, fetchError: null });

		try {
			const response = await fetch(omdbUrl({ s: this.props.query }), {
				signal,
			});
			// Niente controllo su response.ok: anche con chiave sbagliata (401)
			// OMDb manda un JSON con il messaggio in Error, che checkOmdb lancia
			const data = checkOmdb(await response.json());
			// Tengo solo i film con la locandina
			this.setState({
				movies: data.Search.filter((movie) => movie.Poster !== 'N/A'),
			});
		} catch (err) {
			if (err.name !== 'AbortError') this.setState({ fetchError: err.message });
		} finally {
			if (!signal.aborted) this.setState({ isLoading: false });
		}
	};

	componentDidMount() {
		if (OMDB_KEY) this.getMovies();
	}

	// Nuova ricerca dalla navbar: stessa galleria, query diversa -> rifaccio la fetch
	componentDidUpdate(prevProps) {
		if (OMDB_KEY && prevProps.query !== this.props.query) this.getMovies();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { movies, isLoading, fetchError } = this.state;
		const cols = columns[this.props.view];

		return (
			<section className='mb-4'>
				<h2 className='h4 mb-3'>{this.props.title}</h2>
				{!OMDB_KEY ? (
					<ErrorAlert message='manca VITE_OMDB_KEY nel file .env (poi riavvia npm run dev)' />
				) : isLoading ? (
					<Loading />
				) : fetchError ? (
					<ErrorAlert message={fetchError} />
				) : (
					<Row {...cols} className='g-2'>
						{movies.slice(0, cols.lg).map((movie) => (
							<Col key={movie.imdbID}>
								<img
									src={movie.Poster}
									alt={movie.Title}
									className='poster img-fluid w-100'
									role='button'
									onClick={() => this.props.onSelect(movie)}
								/>
							</Col>
						))}
					</Row>
				)}
			</section>
		);
	}
}

export default Gallery;
