import WhyChoiseCard from './whychoise_card/WhyChoiseCard'

export default function WhyChoise() {
  return (
		<section className='whychoise-section'>
			<div className='container'>
				<h2 className='section-title'>Почему на выбирают?</h2>
				<div className='whychoise-cards__wrapper'>
					<WhyChoiseCard
						image='/images/natural-food.svg'
						title='Натурально и вкусно'
						description='Вся наша продукция — от надёжных местных фермеров, которые используют только натуральные корма и не признают добавок, усилителей вкуса и заменителей. Только чистое фермерское качество!'
					/>
					<WhyChoiseCard
						image='/images/hand.svg'
						title='Широкий ассортимент'
						description='От молочных продуктов и сыров до колбасных изделий, домашних полуфабрикатов и сливочного масла. У нас вы найдете качественную консервацию, сухие смеси и многое другое. Каждый наш покупатель обязательно откроет для себя что-то вкусное и подходящее для домашнего стола.'
					/>
					<WhyChoiseCard
						image='/images/shop.svg'
						title='Оффлайн-магазин'
						description='Теперь вам не нужно ехать далеко за город, чтобы попробовать фермерские продукты. Наш отдел удобно расположен по адресу г. Казань, ул. Декабристов д. 186'
					/>
				</div>
			</div>
		</section>
	)
}
