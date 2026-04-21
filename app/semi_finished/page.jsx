import Header from '../../src/components/Header'
import QuestionForm from '../../src/components/QuestionForm'
import Footer from '../../src/components/Footer'
import FooterDown from '../../src/components/FooterDown'
import BreadCrumbs from '../../src/components/BreadCrumbs'
import ProductCard from '../../src/components/moreInfo_product_card/ProductCard.jsx'

export default function page() {

  const semiFinishedData = [
		{
			id: 1,
			title: 'Фарш мясной рубленый',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 2,
			title: 'Фарш говяжий классический',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 3,
			title: 'Фарш куриный рубленый',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 4,
			title: 'Фарш бараний рубленый',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 5,
			title: 'Колбаски',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 6,
			title: 'Колбаска уэтка (куриные)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 7,
			title: 'Колбаска уэтка (говяжья)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 8,
			title: 'Колбаска уэтка (для пикника)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 9,
			title: 'Котлета для бургера (говяжья)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 10,
			title: 'Котлета для бургера (куриная)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 11,
			title: 'Жижки из говядины',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 12,
			title: 'Котлеты "Домашние" (говяжьи)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 13,
			title: 'Котлеты "Домашние" (куриные)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 14,
			title: 'Купаты филейные из индейки (рубленые)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 15,
			title: 'Сольцы из говядины',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 16,
			title: 'Майты (говяжий фарш + картофель)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 17,
			title: 'Пельмени (из мяса конины)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 18,
			title: 'Пельмени Ко-Ко (из мяса индейки)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 19,
			title: 'Пельмени по-Татарски (говядина)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 20,
			title: 'Грегольянс (Овощная)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 21,
			title: 'Фрикадельки',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 22,
			title: 'Хинкали',
			measurement: 'Кг',
			date: 180,
		},

	]

  const semiFinishedData2 = [
		{
			id: 1,
			title: 'Отруб бескостный, пояснично-подвздошня мышца',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 2,
			title: 'Отруб бескостный, спинно-поясничный (толстый край)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 3,
			title: 'Отруб бескостный, спинно-поясничный (тонкий край)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 4,
			title: 'Отруб бескостный, тазобедренный (глазной мускул)',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 5,
			title: 'Отруб бескостный, тазобедренный',
			measurement: 'Кг',
			date: 180,
		},
		{
			id: 6,
			title: 'Отруб бескостный, лопаточный (лопатка)',
			measurement: 'Кг',
			date: 180,
		},
	]
  
	return (
		<div>
			<Header />
			<BreadCrumbs />
			<div className='container'>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Полуфабрикаты</h2>
				</div>
				<div className='product-cards'>
					{semiFinishedData.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (сутки): '
							heightValue='200px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Отрубы говядины</h2>
				</div>
				<div className='product-cards'>
					{semiFinishedData2.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (сутки): '
							heightValue='220px'
						/>
					))}
				</div>
			</div>
			<QuestionForm />
			<Footer />
			<FooterDown />
		</div>
	)
}
