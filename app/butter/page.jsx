import Header from '../../src/components/Header.jsx'
import QuestionForm from '../../src/components/QuestionForm.jsx'
import Footer from '../../src/components/Footer.jsx'
import FooterDown from '../../src/components/FooterDown.jsx'
import BreadCrumbs from '../../src/components/BreadCrumbs.jsx'
import ProductCard from '../../src/components/moreInfo_product_card/ProductCard.jsx'

export default function page() {
	const butterData = [
		{
			id: 1,
			title: 'Масло Крестьянское, 72,5%, 180г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
		{
			id: 2,
			title: 'Масло Традиционное, 82,5%, 180г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
		{
			id: 3,
			title: 'Масло Крестьянское, 72,5%, 200г',
			measurement: 'Шт',
			count: ' ' + 24,
			date: 4,
		},
		{
			id: 4,
			title: 'Масло Традиционное, 82,5%, 200г',
			measurement: 'Шт',
			count: ' ' + 24,
			date: 4,
		},
		{
			id: 5,
			title: 'Масло Крестьянское, 72,5%, 380г',
			measurement: 'Шт',
			count: ' ' + 10,
			date: 4,
		},
		{
			id: 6,
			title: 'Масло Традиционное, 82,5%, 380г',
			measurement: 'Шт',
			count: ' ' + 10,
			date: 4,
		},
		{
			id: 7,
			title: 'Масло сливочное топленое 100% м.д.ж. 300г',
			measurement: 'Шт',
			count: ' ',
			date: 6,
		},
		{
			id: 8,
			title: 'Масло Крестьянское, 72,5% (монолит) 5/10/20кг',
			measurement: 'Кг',
			count: ' ' + 1,
			date: 15,
		},
		{
			id: 9,
			title: 'Масло Традиционное, 82,5% (монолит) 5/10/20кг',
			measurement: 'Кг',
			count: ' ' + 1,
			date: 15,
		},
	]

	const butterData2 = [
		{
			id: 1,
			title: 'Спред м.д.ж 82,5% (монолит) 5/10/20кг ',
			measurement: 'Кг',
			count: ' ' + 1,
			date: 15,
		},
		{
			id: 2,
			title: 'Спред м.д.ж 72,5% (монолит) 5/10/20кг',
			measurement: 'Кг',
			count: ' ' + 1,
			date: 15,
		},
		{
			id: 3,
			title: 'Спред м.д.ж 65% (монолит) 5/10/20кг',
			measurement: 'Кг',
			count: ' ' + 1,
			date: 15,
		},
		{
			id: 4,
			title: 'Спред растительно-жировой м.д.ж. 72,5%, 180г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
		{
			id: 5,
			title: 'Спред растительно-сливочный м.д.ж.72,5% в т.ч. 20% жира, 180г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
		{
			id: 6,
			title:
				'Продукт молокосодержащий с заменителем молочного жира,изготовленный по технологии сливочного масла, 72,5%, 180г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
		{
			id: 7,
			title:
				'Продукт молокосодержащий с заменителем молочного жира, изготовленный по технологии сливочного масла, 72,5%, 200г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
		{
			id: 8,
			title:
				'Продукт молокосодержащий с заменителем молочного жира, изготовленный по технологии сливочного масла, 82,5%, 180г',
			measurement: 'Шт',
			count: ' ' + 12,
			date: 4,
		},
	]

	const butterData3 = [
		{
			id: 1,
			title: 'Сливки пастеризованные 50% м.д.ж.',
			measurement: 'Шт',
			count: ' ' + 0.25,
			date: 15,
		},
		{
			id: 2,
			title: 'Сливки пастеризованные 50% м.д.ж.',
			measurement: 'Шт',
			count: ' ' + 0.5,
			date: 15,
		},
		{
			id: 3,
			title: 'Сливки пастеризованные 40% м.д.ж.',
			measurement: 'Шт',
			count: ' ' + 0.5,
			date: 7,
		},
		{
			id: 4,
			title: 'Айран 1,5% ',
			measurement: 'Шт',
			count: ' ' + 1 + 'л',
			date: 90,
		},
		{
			id: 5,
			title: 'Тан 1,5% ',
			measurement: 'Шт',
			count: ' ' + 1 + 'л',
			date: 90,
		},
	]

	return (
		<div>
			<Header />
			<BreadCrumbs />
			<div className='container'>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Масло ГОСТ</h2>
				</div>
				<div className='product-cards'>
					{butterData.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (мес.): '
							heightValue='220px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Спреды</h2>
				</div>
				<div className='product-cards'>
					{butterData2.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (мес.): '
							heightValue='320px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Сливки и прочее</h2>
				</div>
				<div className='product-cards'>
					{butterData3.map(product => (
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
