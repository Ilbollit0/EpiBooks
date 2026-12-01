import './App.css';
import BtnComponent from './components/BtnComponent';
import ImgComponent from './components/ImgComponent';
function App() {
	return (
		<div className='container'>
			<BtnComponent text='Sono un button' />
			<ImgComponent imageSrc='img/reactLogo.png' altDesc='Logo React' />
			<ImgComponent
				imageSrc='img/webDev.png'
				altDesc='Immagine sviluppo WEB'
			/>
			<BtnComponent text='Sono un nuovo button, sto altrove' />
		</div>
	);
}

export default App;
