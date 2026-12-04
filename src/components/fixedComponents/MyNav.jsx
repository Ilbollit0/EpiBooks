import { Component } from 'react';
import { Container, Form, Nav, Navbar } from 'react-bootstrap';
import { FaBell, FaUser } from 'react-icons/fa';

// Link della navbar: aggiungerne uno = aggiungere una stringa
const links = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List'];

class MyNav extends Component {
	state = {
		search: '',
	};

	handleChange = (e) => {
		const { name, value } = e.target;
		this.setState({ [name]: value });
	};

	// Invio: passo il testo ad App. Testo vuoto = nascondo i risultati
	handleSubmit = (e) => {
		e.preventDefault();
		this.props.onSearch(this.state.search.trim());
	};

	render() {
		return (
			<Navbar expand='lg' data-bs-theme='dark' className='netflix-nav'>
				<Container fluid>
					<Navbar.Brand href='#' className='netflix-logo'>
						NETFLIX
					</Navbar.Brand>
					<Navbar.Toggle aria-controls='main-navbar' />
					<Navbar.Collapse id='main-navbar'>
						{/* activeKey = pagina attuale (evidenziata); onSelect = clic su un link */}
						<Nav
							className='me-auto fw-bold'
							activeKey={this.props.page}
							onSelect={this.props.onNavigate}
						>
							{links.map((link) => (
								<Nav.Link key={link} eventKey={link}>
									{link}
								</Nav.Link>
							))}
						</Nav>
						<div className='d-flex align-items-center gap-3'>
							<Form onSubmit={this.handleSubmit}>
								<Form.Control
									type='search'
									size='sm'
									name='search'
									value={this.state.search}
									onChange={this.handleChange}
									placeholder='Cerca e premi Invio'
									aria-label='Cerca un film'
								/>
							</Form>
							<span className='small'>KIDS</span>
							<FaBell aria-label='Notifiche' />
							<FaUser aria-label='Profilo' />
						</div>
					</Navbar.Collapse>
				</Container>
			</Navbar>
		);
	}
}

export default MyNav;
