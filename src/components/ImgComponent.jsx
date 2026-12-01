import { Component } from 'react';

class ImgComponent extends Component {
	render() {
		return (
			<>
				<img
					src={this.props.imageSrc}
					alt={this.props.altDesc}
					className='img'
				/>
				<button>Sono un button collegato alle immagini</button>
			</>
		);
	}
}

export default ImgComponent;
