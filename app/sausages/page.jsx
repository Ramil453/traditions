import Header from '../../src/components/Header.jsx'
import QuestionForm from '../../src/components/QuestionForm.jsx'
import Footer from '../../src/components/Footer.jsx'
import FooterDown from '../../src/components/FooterDown.jsx'
import BreadCrumbs from '../../src/components/BreadCrumbs.jsx'
import ProductCard from '../../src/components/moreInfo_product_card/ProductCard.jsx'

export default function page() {

    const sausagesData = [
			{
				id: 1,
				title: 'Говядина жилованная 2 сорт зам/мон',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 2,
				title: 'Говядина жилованная 2 сорт Халял зам/мон',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 3,
				title: 'Говядина жилованная в/с зам/мон',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 4,
				title: 'Говядина жилованная в/с Халял зам/мон',
				measurement: 'Кг',
				date: 12,
			},
		]

    const sausagesData2 = [
			{
				id: 1,
				title: 'Сосиски (50-120) Профи (б/о) зам/вал ',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 2,
				title: 'Сосиски (50-170) Профи (б/о) зам/вал ',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 3,
				title: 'Сосиски (70-140) Профи (б/о) зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 4,
				title: 'Сосиски (90-160) Профи (б/о) зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 5,
				title: 'Сосиски Бистро Хорошее дело зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 6,
				title: 'Сосиски Классические Хорошее дело',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 7,
				title: 'Сосиски Восточные с копчением Эко-Халял зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 8,
				title: 'Сосиски Куриные копченые Эко-Халял зам/вак',
				measurement: 'Шт',
				date: 12,
			},
			{
				id: 9,
				title: 'Сосиски Куриные копченые Эко-Халял зам/вак',
				measurement: 'Шт',
				date: 12,
			},
			{
				id: 10,
				title: 'Сосиски Мусульманские Эко-Халял зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 11,
				title: 'Сосиски Мусульманские с копчением Эко-Халял зам/вак ',
				measurement: 'Шт',
				date: 12,
			},
			{
				id: 12,
				title: 'Сосиски с говядиной Эко-Халял зам/вак',
				measurement: 'Шт',
				date: 12,
			},
			{
				id: 13,
				title: 'Сосиски с говядиной Эко-Халял зам/вал',
				measurement: 'Кг',
				date: 12,
			},
		]

    const sausagesData3 = [
			{
				id: 1,
				title: 'Сардельки Сытные Хорошее дело зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 2,
				title: 'Сардельки Мусульманские Эко-Халял зам/вал',
				measurement: 'Кг',
				date: 12,
			},
			{
				id: 3,
				title: 'Сардельки Мусульманские Эко-Халял зам/пак',
				measurement: 'Кг',
				date: 12,
			},
		]

	return (
		<div>
			<Header />
			<BreadCrumbs />
			<div className='container'>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Промышленное сырье</h2>
				</div>
				<div className='product-cards'>
					{sausagesData.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (мес.): '
							temp=' Замороженное'
							heightValue='220px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Сосиски</h2>
				</div>
				<div className='product-cards'>
					{sausagesData2.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (мес.): '
							temp=' Замороженное'
							heightValue='240px'
						/>
					))}
				</div>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Сардельки</h2>
				</div>
				<div className='product-cards'>
					{sausagesData3.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							moreInfo2='Срок годности (мес.): '
							temp=' Замороженное'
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
