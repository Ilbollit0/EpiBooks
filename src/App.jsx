import { Container } from 'react-bootstrap';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import PageHeader from './components/PageHeader';
import Gallery from './components/Gallery';

// Le saghe da mostrare: per aggiungerne una basta una riga qui
const sagas = ['Harry Potter', 'Avengers', 'Star Wars'];

function App() {
	return (
		<>
			<MyNav />
			<Container fluid as='main'>
				<PageHeader />
				{sagas.map((saga) => (
					<Gallery key={saga} title={saga} query={saga} />
				))}
			</Container>
			<MyFooter />
		</>
	);
}

export default App;
