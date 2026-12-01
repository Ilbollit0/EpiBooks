import { Container } from 'react-bootstrap';

const Welcome = () => {
	return (
		<Container as='section' className='text-center my-4'>
			<h1>Benvenuti in EpiBooks!</h1>
			<p className='text-secondary'>Il catalogo dei libri fantasy</p>
		</Container>
	);
};

export default Welcome;
