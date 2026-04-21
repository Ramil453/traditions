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
			title: 'Сухое обезжиренное молоко, 1,5%  ГОСТ',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 2,
			title: 'Сухое молоко цельное, 26% ГОСТ',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 3,
			title: 'Сыворотка сухая молочная, Деминерализованная 25%',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 4,
			title: 'Сыворотка сухая молочная, Деминерализованная 40%',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 5,
			title: 'Сыворотка сухая молочная, Деминерализованная 50%',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 6,
			title: 'СОМ ТУ 1,5%(1)',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 7,
			title: 'СОМ ТУ 1,5%(2)',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 8,
			title: 'СЖК 25%',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
		{
			id: 9,
			title: 'СЖК 50%',
			measurement: 'Кг',
			weight: ' ' + 25,
			pack: ' Мешок',
		},
	]

  return (
    <div>
      <Header />
      <BreadCrumbs />
      <div className='container'>
        <div className='more-info-page__header'>
          <h2 className='page-title'>Сухие смеси</h2>
        </div>
        <div className='product-cards'>
          {preservesData.map(product => (
            <ProductCard
              key={product.id}
              product={product}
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
