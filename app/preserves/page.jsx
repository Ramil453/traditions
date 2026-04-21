import Header from '../../src/components/Header.jsx'
import QuestionForm from '../../src/components/QuestionForm.jsx'
import Footer from '../../src/components/Footer.jsx'
import FooterDown from '../../src/components/FooterDown.jsx'
import BreadCrumbs from '../../src/components/BreadCrumbs.jsx'
import ProductCard from '../../src/components/moreInfo_product_card/ProductCard.jsx'

export default function page() {

  const preservesData = [
		{
			id: 1,
			title: 'Конина тушеная ГОСТ 1/c ',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 2,
			title: 'Конина тушеная ГОСТ в/с',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 3,
			title: 'Конина тушеная ГОСТ в/c отборная',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 4,
			title: 'Говядина тушеная 1/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 5,
			title: 'Говядина тушеная ГОСТ в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 6,
			title: 'Говядина тушеная в/c отборная',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 7,
			title: 'Говядина тушеная с кониной в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 8,
			title: 'Конина тушеная с томатным соусом в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 9,
			title: 'Баранина тушеная ГОСТ в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 10,
			title: 'Мясо кур в собственном соку в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 11,
			title: 'Мясо уток в собственном соку в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 12,
			title: 'Мясо гусей в собственном соку в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
		{
			id: 13,
			title: 'Мясо индейки в собственном соку в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 5,
			volume: ' ' + 0.325,
		},
	]

  const preservesData2 = [
		{
			id: 1,
			title: 'Каша гречневая с кониной',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 2,
			title: 'Каша рисовая с кониной ',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 3,
			title: 'Каша перловая с кониной',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 4,
			title: 'Каша пшенная с кониной',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 5,
			title: 'Горох с говядиной',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 6,
			title: 'Плов с бараниной в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 7,
			title: 'Плов с кониной в/c',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
	]

  const preservesData3 = [
		{
			id: 1,
			title: 'Язык деликатесный конский в желе',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 2,
			title: 'Паштет печеночный',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.26,
		},
		{
			id: 3,
			title: 'Печень конская в собственном соку',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
		{
			id: 4,
			title: 'Требуха конская тушеная',
			measurement: 'Шт',
			count: ' ' + 36,
			date: 3,
			volume: ' ' + 0.325,
		},
	]

  return (
		<div>
			<Header />
			<BreadCrumbs />
			<div className='container'>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Консервы мясные</h2>
				</div>
				<div className='product-cards'>
					{preservesData.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (год): '
							heightValue='240px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Консервы мясорастительные </h2>
				</div>
				<div className='product-cards'>
					{preservesData2.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (год): '
							heightValue='240px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Консервы из субпродуктов</h2>
				</div>
				<div className='product-cards'>
					{preservesData3.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (год): '
							heightValue='240px'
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
