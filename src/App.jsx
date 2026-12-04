import { Container } from 'react-bootstrap';
import MyNav from './components/fixedComponents/MyNav';
import MyFooter from './components/fixedComponents/MyFooter';
import PageHeader from './components/PageHeader';

function App() {
	return (
		<>
			<MyNav />
			<Container fluid as='main'>
				<PageHeader />
				{/* Tappa 2: qui arrivano le gallerie dei film */}
			</Container>
			<MyFooter />
		</>
	);
}

export default App;
