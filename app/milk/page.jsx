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
			title: 'Крупный опт',
		},
	]

	return (
		<div>
			<Header />
			<BreadCrumbs />
			<div className='container'>
				<div className='more-info-page__header'>
					<h2 className='page-title'>Молоко</h2>
				</div>
				<div className='product-cards'>
					{preservesData.map(product => (
						<ProductCard
							key={product.id}
							product={product}
							heightValue='130px'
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
