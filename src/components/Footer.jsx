import Link from 'next/link'

export default function Footer() {
	return (
		<div className='container'>
			<footer className='footer' id='contact'>
				<div className='footer-text__content'>
					<div className='contact-text'>
						<h3>Контакты</h3>
						<p>+7 960 064 04 44</p>
						<p>Ежедневно с 9:00 до 20:00</p>
						<p>г.Казань, ул.Декабристов д.186, оф.63</p>
						<p>info@kazantraditions.ru</p>
					</div>
					<div className='navigation-text'>
						<h3>Навигация</h3>
						<Link href='/#catalog'>Каталог продукции</Link>
						<Link href='/#about'>О нас</Link>
						<Link href='#questions'>Сделать заказ</Link>
					</div>
				</div>

				<iframe
					src='https://yandex.ru/map-widget/v1/?ll=49.083588%2C55.841670&mode=whatshere&whatshere%5Bpoint%5D=49.083588%2C55.841670&whatshere%5Bzoom%5D=17&z=16'
					width='60%'
					style={{ border: 'none' }}
					height='400'
					className='map'
				></iframe>
			</footer>
		</div>
	)
}
