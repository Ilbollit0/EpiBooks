import { Component } from 'react';
import { Container } from 'react-bootstrap';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import PageHeader from './components/PageHeader';
import Gallery from './components/Gallery';
import MovieRow from './components/MovieRow';
import MovieModal from './components/MovieModal';

// Le saghe da mostrare: per aggiungerne una basta una riga qui
const sagas = ['Harry Potter', 'Avengers', 'Star Wars'];

// My List resta salvata nel browser (localStorage) anche ricaricando la pagina
const STORAGE_KEY = 'epifilm-my-list';

const loadMyList = () => {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
	} catch {
		return []; // Dato rovinato nel localStorage: riparto da una lista vuota
	}
};

const isInList = (list, movie) =>
	list.some((saved) => saved.imdbID === movie.imdbID);

// App tiene lo stato condiviso: la pagina e la ricerca (dalla navbar), la vista
// (dai pulsanti di PageHeader), il film cliccato (modale) e My List
class App extends Component {
	state = {
		page: 'TV Shows',
		query: '',
		view: 'small', // 6 locandine per riga, come nella grafica del prof
		selected: null, // film cliccato: { imdbID, Title, Poster, ... } oppure null
		myList: loadMyList(),
	};

	// Se il film è già nella lista lo tolgo, altrimenti lo aggiungo (senza mutare lo stato)
	toggleMyList = (movie) => {
		this.setState((prevState) => ({
			myList: isInList(prevState.myList, movie)
				? prevState.myList.filter((saved) => saved.imdbID !== movie.imdbID)
				: [...prevState.myList, movie],
		}));
	};

	// Ogni volta che My List cambia la salvo nel localStorage
	componentDidUpdate(prevProps, prevState) {
		if (prevState.myList !== this.state.myList) {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.myList));
		}
	}

	render() {
		const { page, query, view, selected, myList } = this.state;
		// Props uguali per tutte le righe di locandine: le scrivo una volta sola
		const rowProps = {
			view,
			onSelect: (movie) => this.setState({ selected: movie }),
		};

		return (
			<>
				<MyNav
					page={page}
					onNavigate={(page) => this.setState({ page })}
					onSearch={(query) => this.setState({ query })}
				/>
				<Container fluid as='main'>
					<PageHeader
						title={page}
						view={view}
						onViewChange={(view) => this.setState({ view })}
					/>
					{query && (
						<Gallery
							title={`Risultati per "${query}"`}
							query={query}
							{...rowProps}
						/>
					)}
					{page === 'My List' ? (
						myList.length > 0 ? (
							<MovieRow movies={myList} {...rowProps} />
						) : (
							<p className='text-secondary'>
								La tua lista è vuota: apri un film e premi "Aggiungi alla lista".
							</p>
						)
					) : (
						sagas.map((saga) => (
							<Gallery key={saga} title={saga} query={saga} {...rowProps} />
						))
					)}
				</Container>
				<MyFooter />
				<MovieModal
					movie={selected}
					inMyList={selected !== null && isInList(myList, selected)}
					onHide={() => this.setState({ selected: null })}
					onToggleMyList={this.toggleMyList}
				/>
			</>
		);
	}
}

export default App;
