import { Component } from 'react';
import { Button, ButtonGroup, Card, Col, Container, Row } from 'react-bootstrap';
import fantasy from '../data/fantasy.json';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

// I tre ordinamenti: ogni chiave corrisponde a un button
const sorters = {
	title: (a, b) => a.title.localeCompare(b.title),
	priceAsc: (a, b) => a.price - b.price,
	priceDesc: (a, b) => b.price - a.price,
};

class AllTheBooks extends Component {
	state = {
		order: 'title',
	};

	render() {
		// toSorted crea un nuovo array: il JSON originale non viene modificato
		const books = fantasy.toSorted(sorters[this.state.order]);

		return (
			<Container as='section'>
				<ButtonGroup className='mb-3'>
					<Button
						variant={
							this.state.order === 'title' ? 'dark' : 'outline-dark'
						}
						onClick={() => this.setState({ order: 'title' })}
					>
						Titolo
					</Button>
					<Button
						variant={
							this.state.order === 'priceAsc'
								? 'dark'
								: 'outline-dark'
						}
						onClick={() => this.setState({ order: 'priceAsc' })}
					>
						Prezzo ascendente
					</Button>
					<Button
						variant={
							this.state.order === 'priceDesc'
								? 'dark'
								: 'outline-dark'
						}
						onClick={() => this.setState({ order: 'priceDesc' })}
					>
						Prezzo discendente
					</Button>
				</ButtonGroup>

				<Row className='g-3'>
					{books.map((book) => (
						<Col xs={6} md={4} lg={3} key={book.asin}>
							<Card className='h-100'>
								<Card.Img
									variant='top'
									src={book.img}
									alt={book.title}
									className='book-cover'
								/>
								<Card.Body>
									<Card.Title className='fs-6'>
										{book.title}
									</Card.Title>
									<Card.Text>{euro.format(book.price)}</Card.Text>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			</Container>
		);
	}
}

export default AllTheBooks;
