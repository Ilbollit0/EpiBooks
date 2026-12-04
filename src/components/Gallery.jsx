import { Component } from 'react';
import { Col, Row } from 'react-bootstrap';
import { OMDB_KEY, checkOmdb, omdbUrl } from '../config';
import Loading from './Loading';
import ErrorAlert from './ErrorAlert';

// Una riga di locandine: lo stesso componente si usa per ogni saga,
// cambiano solo le props title (titolo della riga) e query (ricerca su OMDb)
class Gallery extends Component {
	state = {
		movies: [],
		isLoading: true,
		fetchError: null,
	};

	controller = null; // Per annullare la richiesta se il component viene smontato

	getMovies = async () => {
		// Controller nuovo a ogni fetch: in sviluppo StrictMode monta, smonta e
		// rimonta il component, e un controller già annullato bloccherebbe la fetch
		this.controller = new AbortController();
		const { signal } = this.controller;
		try {
			const response = await fetch(omdbUrl({ s: this.props.query }), {
				signal,
			});
			// Niente controllo su response.ok: anche con chiave sbagliata (401)
			// OMDb manda un JSON con il messaggio in Error, che checkOmdb lancia
			const data = checkOmdb(await response.json());
			// Tengo solo i film con la locandina e al massimo 6, come nella grafica
			this.setState({
				movies: data.Search.filter((movie) => movie.Poster !== 'N/A').slice(
					0,
					6,
				),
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

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { movies, isLoading, fetchError } = this.state;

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
					<Row xs={2} sm={3} md={4} lg={6} className='g-2'>
						{movies.map((movie) => (
							<Col key={movie.imdbID}>
								<img
									src={movie.Poster}
									alt={movie.Title}
									className='poster img-fluid w-100'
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
