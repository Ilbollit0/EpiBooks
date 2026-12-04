import { Button, Dropdown } from 'react-bootstrap';
import { BsGrid3X3GapFill, BsGridFill } from 'react-icons/bs';

// Generi scritti come nel campo Genre di OMDb: sono quelli che compaiono
// davvero nei film delle nostre saghe (Thriller e Drama quasi mai, quindi esclusi)
const genres = [
	'Action',
	'Adventure',
	'Animation',
	'Comedy',
	'Family',
	'Fantasy',
	'Sci-Fi',
];

// I due pulsanti della vista: 'large' = locandine grandi, 'small' = più piccole
const viewButtons = [
	{ view: 'large', label: 'Vista grande', Icon: BsGridFill },
	{ view: 'small', label: 'Vista piccola', Icon: BsGrid3X3GapFill },
];

// Titolo della pagina, menu Genres (filtro) e pulsanti della vista.
// La vista attiva è bianca, l'altra grigia.
// Props: title, view, onViewChange, showGenres (false = menu nascosto),
// genre (genere scelto o null), onGenreChange
const PageHeader = ({
	title,
	view,
	onViewChange,
	showGenres,
	genre,
	onGenreChange,
}) => {
	return (
		<div className='d-flex justify-content-between align-items-center my-4'>
			<div className='d-flex align-items-center gap-4'>
				<h1 className='h2 mb-0'>{title}</h1>
				{/* onSelect riceve l'eventKey della voce cliccata: '' = tutti i generi */}
				{showGenres && (
					<Dropdown
						data-bs-theme='dark'
						onSelect={(key) => onGenreChange(key || null)}
					>
						<Dropdown.Toggle
							variant='outline-light'
							size='sm'
							className='rounded-0'
						>
							{genre ?? 'Genres'}
						</Dropdown.Toggle>
						<Dropdown.Menu>
							<Dropdown.Item eventKey='' active={genre === null}>
								All genres
							</Dropdown.Item>
							<Dropdown.Divider />
							{genres.map((item) => (
								<Dropdown.Item key={item} eventKey={item} active={item === genre}>
									{item}
								</Dropdown.Item>
							))}
						</Dropdown.Menu>
					</Dropdown>
				)}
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
