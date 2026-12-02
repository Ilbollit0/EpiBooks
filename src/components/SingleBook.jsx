import { Card } from 'react-bootstrap';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

// Componente a funzione: riceve il libro dal padre (AllTheBooks) tramite props
const SingleBook = ({ book }) => {
	return (
		<Card className='h-100'>
			<Card.Img
				variant='top'
				src={book.img}
				alt={book.title}
				className='book-cover'
			/>
			<Card.Body>
				<Card.Title className='fs-6'>{book.title}</Card.Title>
				<Card.Text>{euro.format(book.price)}</Card.Text>
			</Card.Body>
		</Card>
	);
};

export default SingleBook;
