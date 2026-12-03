import { Component } from 'react';
import { Alert, Spinner } from 'react-bootstrap';
import { COMMENTS_URL, TOKEN, authHeaders } from '../config';
import CommentList from './CommentList';
import AddComment from './AddComment';

class CommentArea extends Component {
	state = {
		comments: [],
		isLoading: false,
		fetchError: null,
	};

	controller = null; // Per annullare la richiesta se il component viene smontato

	// GET: recensioni del libro selezionato
	getComments = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, fetchError: null });

		try {
			const response = await fetch(COMMENTS_URL + this.props.asin, {
				headers: authHeaders(),
				signal,
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			this.setState({ comments: await response.json() });
		} catch (err) {
			if (err.name !== 'AbortError')
				this.setState({ fetchError: err.message });
		} finally {
			if (!signal.aborted) this.setState({ isLoading: false });
		}
	};

	// Dopo una POST riuscita aggiungo la recensione senza mutare lo stato
	addComment = (newComment) => {
		this.setState((prevState) => ({
			comments: [...prevState.comments, newComment],
		}));
	};

	// EXTRA - DELETE: elimina una recensione
	deleteComment = async (commentId) => {
		this.setState({ fetchError: null });
		try {
			const response = await fetch(COMMENTS_URL + commentId, {
				method: 'DELETE',
				headers: authHeaders(),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			this.setState((prevState) => ({
				comments: prevState.comments.filter((c) => c._id !== commentId),
			}));
		} catch (err) {
			this.setState({
				fetchError: `Cancellazione non riuscita: ${err.message}`,
			});
		}
	};

	componentDidMount() {
		this.getComments();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { comments, isLoading, fetchError } = this.state;

		if (!TOKEN) {
			return (
				<Alert variant='warning' className='small'>
					Token mancante: inseriscilo in .env e riavvia npm run dev
				</Alert>
			);
		}

		return (
			<div className='mt-3'>
				<h6>Recensioni</h6>
				{isLoading && (
					<div className='text-center my-2'>
						<Spinner animation='border' size='sm' role='status'>
							<span className='visually-hidden'>Caricamento...</span>
						</Spinner>
					</div>
				)}
				{fetchError && (
					<Alert variant='danger' className='small'>
						Errore: {fetchError}
					</Alert>
				)}
				{!isLoading && !fetchError && comments.length === 0 && (
					<p className='small text-secondary'>Ancora nessuna recensione</p>
				)}
				<CommentList
					comments={comments}
					onDelete={this.deleteComment}
				/>
				<AddComment asin={this.props.asin} onAdded={this.addComment} />
			</div>
		);
	}
}

export default CommentArea;
