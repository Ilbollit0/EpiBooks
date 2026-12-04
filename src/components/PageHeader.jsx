import { Button, Dropdown } from 'react-bootstrap';
import { BsGrid3X3GapFill, BsGridFill } from 'react-icons/bs';

const genres = ['Comedy', 'Drama', 'Thriller'];

// I due pulsanti della vista: 'large' = locandine grandi, 'small' = più piccole
const viewButtons = [
	{ view: 'large', label: 'Vista grande', Icon: BsGridFill },
	{ view: 'small', label: 'Vista piccola', Icon: BsGrid3X3GapFill },
];

// Titolo della pagina, menu Genres e pulsanti della vista.
// La vista attiva è bianca, l'altra grigia.
const PageHeader = ({ title, view, onViewChange }) => {
	return (
		<div className='d-flex justify-content-between align-items-center my-4'>
			<div className='d-flex align-items-center gap-4'>
				<h1 className='h2 mb-0'>{title}</h1>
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
				{viewButtons.map(({ view: buttonView, label, Icon }) => (
					<Button
						key={buttonView}
						variant='link'
						className={buttonView === view ? 'text-light' : 'text-secondary'}
						aria-label={label}
						aria-pressed={buttonView === view}
						onClick={() => onViewChange(buttonView)}
					>
						<Icon />
					</Button>
				))}
			</div>
		</div>
	);
};

export default PageHeader;
