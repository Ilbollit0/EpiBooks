import { Button, Col, Container, Row } from 'react-bootstrap';
import { BsFacebook, BsInstagram, BsTwitter, BsYoutube } from 'react-icons/bs';

const currentYear = new Date().getFullYear();

const socials = [
	{ name: 'Facebook', Icon: BsFacebook },
	{ name: 'Instagram', Icon: BsInstagram },
	{ name: 'Twitter', Icon: BsTwitter },
	{ name: 'YouTube', Icon: BsYoutube },
];

// Le 4 colonne di link: ogni array interno è una colonna
const linkColumns = [
	['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
	['Audio Description', 'Investor Relations', 'Legal Notices'],
	['Help Center', 'Jobs', 'Cookie Preferences'],
	['Gift Cards', 'Terms of Use', 'Corporate Information'],
];

const MyFooter = () => {
	return (
		<footer className='netflix-footer py-5 mt-4'>
			<Container>
				<Row className='justify-content-center'>
					<Col xs={12} md={10} lg={8}>
						<div className='d-flex gap-3 fs-5 mb-3'>
							{socials.map(({ name, Icon }) => (
								<a key={name} href='#' aria-label={name}>
									<Icon />
								</a>
							))}
						</div>
						<Row className='small'>
							{linkColumns.map((column) => (
								<Col xs={6} md={3} key={column[0]}>
									{column.map((link) => (
										<p key={link} className='mb-2'>
											<a href='#'>{link}</a>
										</p>
									))}
								</Col>
							))}
						</Row>
						<Button
							variant='outline-secondary'
							size='sm'
							className='rounded-0 my-3'
						>
							Service Code
						</Button>
						<p className='small mb-0'>
							&copy; 1997-{currentYear} Netflix, Inc.
						</p>
					</Col>
				</Row>
			</Container>
		</footer>
	);
};

export default MyFooter;
