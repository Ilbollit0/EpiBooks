import { Component } from 'react';
import { Container, Modal } from 'react-bootstrap';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import PageHeader from './components/PageHeader';
import Gallery from './components/Gallery';
import MovieDetails from './components/MovieDetails';

// Le saghe da mostrare: per aggiungerne una basta una riga qui
const sagas = ['Harry Potter', 'Avengers', 'Star Wars'];

// App tiene lo stato condiviso: la ricerca (dalla navbar), la vista
// (dai pulsanti di PageHeader) e il film cliccato (per la modale dei dettagli)
class App extends Component {
	state = {
		query: '',
		view: 'small', // 6 locandine per riga, come nella grafica del prof
		selected: null, // film cliccato: { imdbID, Title, ... } oppure null
	};

	selectMovie = (movie) => this.setState({ selected: movie });

	closeModal = () => this.setState({ selected: null });

	render() {
		const { query, view, selected } = this.state;
		// Props uguali per tutte le gallerie: le scrivo una volta sola
		const galleryProps = { view, onSelect: this.selectMovie };

		return (
			<>
				<MyNav onSearch={(query) => this.setState({ query })} />
				<Container fluid as='main'>
					<PageHeader
						view={view}
						onViewChange={(view) => this.setState({ view })}
					/>
					{query && (
						<Gallery
							title={`Risultati per "${query}"`}
							query={query}
							{...galleryProps}
						/>
					)}
					{sagas.map((saga) => (
						<Gallery key={saga} title={saga} query={saga} {...galleryProps} />
					))}
				</Container>
				<MyFooter />

				{/* Una sola modale per tutta la pagina: si apre quando c'è un film selezionato.
				    MovieDetails viene montato all'apertura (fetch) e smontato alla chiusura */}
				<Modal
					show={selected !== null}
					onHide={this.closeModal}
					size='lg'
					centered
					scrollable
					data-bs-theme='dark'
				>
					<Modal.Header closeButton>
						<Modal.Title className='fs-5'>{selected?.Title}</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						{selected && <MovieDetails imdbID={selected.imdbID} />}
					</Modal.Body>
				</Modal>
			</>
		);
	}
}

export default App;
