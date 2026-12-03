import { Button, ListGroup } from 'react-bootstrap';

// Voto sempre tra 0 e 5 (repeat con un numero negativo darebbe errore)
const stars = (rate) => Math.min(5, Math.max(0, Number(rate) || 0));

// Componente a funzione: riceve le recensioni e la funzione per eliminarle
const CommentList = ({ comments, onDelete }) => {
	return (
		<ListGroup className='mb-2'>
			{comments.map((c) => (
				<ListGroup.Item
					key={c._id}
					className='d-flex justify-content-between align-items-start gap-2 small'
				>
					<div>
						<span className='text-warning'>
							{'★'.repeat(stars(c.rate))}
							{'☆'.repeat(5 - stars(c.rate))}
						</span>
						<br />
						{c.comment}
					</div>
					<Button
						variant='light'
						size='sm'
						aria-label='Elimina la recensione'
						onClick={() => onDelete(c._id)}
					>
						❌
					</Button>
				</ListGroup.Item>
			))}
		</ListGroup>
	);
};

export default CommentList;
