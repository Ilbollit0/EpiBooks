import { Component } from 'react';
import { Container } from 'react-bootstrap';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import PageHeader from './components/PageHeader';
import Gallery from './components/Gallery';

// Le saghe da mostrare: per aggiungerne una basta una riga qui
const sagas = ['Harry Potter', 'Avengers', 'Star Wars'];

// App tiene lo stato condiviso: la ricerca (dalla navbar)
// e la vista (dai pulsanti di PageHeader), e lo passa alle gallerie
class App extends Component {
	state = {
		query: '',
		view: 'small', // 6 locandine per riga, come nella grafica del prof
	};

	render() {
		const { query, view } = this.state;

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
							view={view}
						/>
					)}
					{sagas.map((saga) => (
						<Gallery key={saga} title={saga} query={saga} view={view} />
					))}
				</Container>
				<MyFooter />
			</>
		);
	}
}

export default App;
