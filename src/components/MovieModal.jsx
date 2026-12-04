import { Button, Modal } from 'react-bootstrap';
import { FaCheck, FaPlus } from 'react-icons/fa';
import MovieDetails from './MovieDetails';

// Modale del film cliccato. Props: movie (oppure null = chiusa), inMyList,
// onHide (chiudi), onToggleMyList (aggiungi/togli da My List).
// MovieDetails viene montato all'apertura (fetch) e smontato alla chiusura
const MovieModal = ({ movie, inMyList, onHide, onToggleMyList }) => {
	return (
		<Modal
			show={movie !== null}
			onHide={onHide}
			size='lg'
			centered
			scrollable
			data-bs-theme='dark'
		>
			<Modal.Header closeButton>
				<Modal.Title className='fs-5'>{movie?.Title}</Modal.Title>
			</Modal.Header>
			{movie && (
				<>
					<Modal.Body>
						<MovieDetails imdbID={movie.imdbID} />
					</Modal.Body>
					<Modal.Footer>
						<Button
							variant={inMyList ? 'light' : 'outline-light'}
							className='rounded-0'
							aria-pressed={inMyList}
							onClick={() => onToggleMyList(movie)}
						>
							{inMyList ? (
								<>
									<FaCheck /> Togli dalla lista
								</>
							) : (
								<>
									<FaPlus /> Aggiungi alla lista
								</>
							)}
						</Button>
					</Modal.Footer>
				</>
			)}
		</Modal>
	);
};

export default MovieModal;
