import { Button, Dropdown } from 'react-bootstrap';
import { BsGrid3X3GapFill, BsGridFill } from 'react-icons/bs';

const genres = ['Comedy', 'Drama', 'Thriller'];

// Titolo "TV Shows", menu Genres e pulsanti della vista (attivi dalla tappa 3)
const PageHeader = () => {
	return (
		<div className='d-flex justify-content-between align-items-center my-4'>
			<div className='d-flex align-items-center gap-4'>
				<h1 className='h2 mb-0'>TV Shows</h1>
				<Dropdown data-bs-theme='dark'>
					<Dropdown.Toggle
						variant='outline-light'
						size='sm'
						className='rounded-0'
					>
						Genres
					</Dropdown.Toggle>
					<Dropdown.Menu>
						{genres.map((genre) => (
							<Dropdown.Item key={genre} href='#'>
								{genre}
							</Dropdown.Item>
						))}
					</Dropdown.Menu>
				</Dropdown>
			</div>
			<div className='d-flex gap-2'>
				<Button variant='link' className='text-light' aria-label='Vista grande'>
					<BsGridFill />
				</Button>
				<Button variant='link' className='text-light' aria-label='Vista piccola'>
					<BsGrid3X3GapFill />
				</Button>
			</div>
		</div>
	);
};

export default PageHeader;
