import { Container, Form, Nav, Navbar } from 'react-bootstrap';
import { FaBell, FaUser } from 'react-icons/fa';

// Link della navbar: aggiungerne uno = aggiungere una stringa
const links = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List'];

const MyNav = () => {
	return (
		<Navbar expand='lg' data-bs-theme='dark' className='netflix-nav'>
			<Container fluid>
				<Navbar.Brand href='#' className='netflix-logo'>
					NETFLIX
				</Navbar.Brand>
				<Navbar.Toggle aria-controls='main-navbar' />
				<Navbar.Collapse id='main-navbar'>
					<Nav className='me-auto fw-bold'>
						{links.map((link) => (
							<Nav.Link
								key={link}
								href='#'
								active={link === 'TV Shows'}
							>
								{link}
							</Nav.Link>
						))}
					</Nav>
					<div className='d-flex align-items-center gap-3'>
						<Form.Control
							type='search'
							size='sm'
							placeholder='Cerca e premi Invio'
							aria-label='Cerca un film'
						/>
						<span className='small'>KIDS</span>
						<FaBell aria-label='Notifiche' />
						<FaUser aria-label='Profilo' />
					</div>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNav;
