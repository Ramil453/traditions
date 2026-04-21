import Header from '../../src/components/Header'
import QuestionForm from '../../src/components/QuestionForm'
import Footer from '../../src/components/Footer'
import FooterDown from '../../src/components/FooterDown'
import BreadCrumbs from '../../src/components/BreadCrumbs'
import ProductCard from '../../src/components/moreInfo_product_card/ProductCard.jsx'

export default function page() {

	const cheeseData = [
		{
			id: 1,
			title: 'Сулугуни',
			measurement: 'Кг',
			size: 0.2,
			date: 45,
		},
		{
			id: 2,
			title: 'По-Адыгейски',
			measurement: 'Кг',
			size: 0.2,
			date: 10,
		},
		{
			id: 3,
			title: 'Брынза',
			measurement: 'Кг',
			size: 0.2,
			date: 75,
		},
		{
			id: 4,
			title: 'Чечил',
			measurement: 'Кг',
			size: 0.1,
			date: 45,
		},
		{
			id: 5,
			title: 'Лабне',
			measurement: 'Шт',
			size: 0.15,
			date: 30,
		},
		{
			id: 6,
			title: 'Качотта',
			measurement: 'Кг',
			size: 0.2,
			date: 120,
		},
		{
			id: 7,
			title: 'Чеддер',
			measurement: 'Кг',
			size: 0.2,
			date: 120,
		},
		{
			id: 8,
			title: 'Пармезан',
			measurement: 'Кг',
			size: 0.2,
			date: 180,
		},
		{
			id: 9,
			title: 'Азиага',
			measurement: 'Кг',
			size: 0.2,
			date: 180,
		},
		{
			id: 10,
			title: 'Камамбер',
			measurement: 'Шт',
			size: 0.125,
			date: 60,
		},
		{
			id: 11,
			title: 'Бри',
			measurement: 'Шт',
			size: 0.125,
			date: 60,
		},
		{
			id: 12,
			title: 'Халуми',
			measurement: 'Шт',
			size: 130,
			date: 75,
		},
		{
			id: 13,
			title: 'Костромской',
			measurement: 'Шт',
			size: 0.15,
			date: 120,
		},
		{
			id: 14,
			title: 'Российский',
			measurement: 'Шт',
			size: 0.25,
			date: 120,
		},
		{
			id: 15,
			title: 'Голландский',
			measurement: 'Шт',
			size: 0.25,
			date: 120,
		},
		{
			id: 16,
			title: 'Пармезан',
			measurement: 'Шт',
			size: 0.25,
			date: 120,
		},
		{
			id: 17,
			title: 'Легкий',
			measurement: 'Шт',
			size: 0.25,
			date: 120,
		},
		{
			id: 18,
			title: 'Халуми с чесноком и укропом',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 19,
			title: 'Халуми с паприкой',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 20,
			title: 'Халуми с жареными грибами',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 21,
			title: 'Халуми с белыми грибами',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 22,
			title: 'Халуми с вялеными томатами с зеленью',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 23,
			title: 'Халуми холодец с хреном и травами',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 24,
			title: 'Халуми с кинзой',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 25,
			title: 'Халуми с восточным вкусом',
			measurement: 'Шт',
			size: 0.15,
			date: 75,
		},
		{
			id: 26,
			title: 'Легкий тертый',
			measurement: 'Шт',
			size: 0.15,
			date: 120,
		},
		{
			id: 27,
			title: 'Пармезан тертый',
			measurement: 'Шт',
			size: 0.15,
			date: 120,
		},
		{
			id: 28,
			title: 'Сулугуни тертый',
			measurement: 'Шт',
			size: 0.15,
			date: 60,
		},
		{
			id: 29,
			title: 'Сулугуни в головках',
			measurement: 'Кг',
			size: '4-5',
			date: 60,
		},
		{
			id: 30,
			title: 'Голландский в головках',
			measurement: 'Кг',
			size: '4-5',
			date: 120,
		},
		{
			id: 31,
			title: 'Легкий в головках',
			measurement: 'Кг',
			size: '4-5',
			date: 120,
		},
	]

	const cheeseData2 = [
		{
			id: 1,
			title: 'Косичка молочная (100гр)',
			measurement: 'Шт',
		},
		{
			id: 2,
			title: 'Косичка копченая (100гр)',
			measurement: 'Шт',
		},
		{
			id: 3,
			title: 'Косичка молочная (250гр)',
			measurement: 'Кг',
		},
		{
			id: 4,
			title: 'Косичка копченая (250гр)',
			measurement: 'Кг',
		},
	]

	const cheeseData3 = [
		{
			id: 1,
			title: 'Чечил молочный (100гр)',
			measurement: 'Шт',
		},
		{
			id: 2,
			title: 'Чечил с укропом и чесноком (100гр)',
			measurement: 'Шт',
		},
		{
			id: 3,
			title: 'Чечил с аджикой (100гр)',
			measurement: 'Шт',
		},
		{
			id: 4,
			title: 'Чечил копченый (100гр)',
			measurement: 'Шт',
		},
		{
			id: 5,
			title: 'Чечил со вкусом «Васаби» (100гр)',
			measurement: 'Шт',
		},
		{
			id: 6,
			title: 'Чечил острый Чили (100гр)',
			measurement: 'Шт',
		},
		{
			id: 7,
			title: 'Чечил молочный (кусочки)',
			measurement: 'Кг',
		},
		{
			id: 8,
			title: 'Чечил копченый (кусочки)',
			measurement: 'Кг',
		},
		{
			id: 9,
			title: 'Чечил молочный (осьминог)',
			measurement: 'Кг',
		},
		{
			id: 10,
			title: 'Чечил копченый (осьминог)',
			measurement: 'Кг',
		},
		{
			id: 11,
			title: 'Чечил с аджикой (кусочки)',
			measurement: 'Кг',
		},
		{
			id: 12,
			title: 'Чечил с укропом и чесноком (кусочки)',
			measurement: 'Кг',
		},
		{
			id: 13,
			title: 'Чечил острый Чили (кусочки)',
			measurement: 'Кг',
		},
	]

	const cheeseData4 = [
		{
			id: 1,
			title: 'Паутинка молочная (100гр)',
			measurement: 'Шт',
			size: 100,
		},
		{
			id: 2,
			title: 'Паутинка с аджикой (100гр)',
			measurement: 'Шт',
			size: 100,
		},
		{
			id: 3,
			title: 'Паутинка с укропом и чесноком (100гр)',
			measurement: 'Шт',
			size: 100,
		},
		{
			id: 4,
			title: 'Паутинка с аджикой',
			measurement: 'Кг',
		},
		{
			id: 5,
			title: 'Паутинка с укропом и чесноком',
			measurement: 'Кг',
		},
		{
			id: 6,
			title: 'Паутинка с укропом и чесноком',
			measurement: 'Кг',
		},
		{
			id: 7,
			title: 'Паутинка копченая',
			measurement: 'Кг',
		},
		{
			id: 8,
			title: 'Паутинка молочная',
			measurement: 'Кг',
		},
		{
			id: 9,
			title: 'Паутинка с Васаби',
			measurement: 'Кг',
		},
		{
			id: 10,
			title: 'Паутинка острый Чили',
			measurement: 'Кг',
		},
		{
			id: 11,
			title: 'Паутинка с паприкой и чесноком',
			measurement: 'Кг',
		},
	]

	const cheeseData5 = [
		{
			id: 1,
			title: 'Бочонки молочный',
			measurement: 'Кг',
		},
		{
			id: 2,
			title: 'Бочонки копченый',
			measurement: 'Кг',
		},
		{
			id: 3,
			title: 'Бочонки с укропом',
			measurement: 'Кг',
		},
		{
			id: 4,
			title: 'Бочонки с аджикой',
			measurement: 'Кг',
		},
		{
			id: 5,
			title: 'Сулугуни',
			measurement: 'Кг',
		},
		{
			id: 6,
			title: 'сухой Бочонки',
			measurement: 'Кг',
		},
		{
			id: 7,
			title: 'сухой Хворост',
			measurement: 'Кг',
		},
	]

	return (
		<div>
			<Header />
			<BreadCrumbs />
			<div className='container'>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Обычные сыры</h2>
				</div>
				<div className='product-cards'>
					{cheeseData.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							mainProductTitle='Сыр '
							moreInfo='Размер фасовки: '
							moreInfo2='Срок годности (сутки): '
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Сыры косички</h2>
				</div>
				<div className='product-cards'>
					{cheeseData2.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							mainProductTitle='Сыр '
							heightValue='180px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Сыры Чечил</h2>
				</div>
				<div className='product-cards'>
					{cheeseData3.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							mainProductTitle='Сыр '
							heightValue='170px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Сыры Паутинка</h2>
				</div>
				<div className='product-cards'>
					{cheeseData4.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							mainProductTitle='Сыр '
							heightValue='170px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Другие сыры</h2>
				</div>
				<div className='product-cards'>
					{cheeseData5.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							mainProductTitle='Сыр '
							heightValue='150px'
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
