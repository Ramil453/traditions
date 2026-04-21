import Header from "../src/components/Header"
import MainBanner from "../src/components/MainBanner"
import OurProducts from "../src/components/OurProducts"
import AboutUs from '../src/components/AboutUs'
import WhyChoise from '../src/components/WhyChoise'
import QuestionForm from '../src/components/QuestionForm'
import Footer from '../src/components/Footer'
import FooterDown from '../src/components/FooterDown'

export default function Home() {
  return (
		<>
			<Header />
			<MainBanner />
			<OurProducts />
			<AboutUs />
			<WhyChoise />
			<QuestionForm />
			<Footer />
			<FooterDown />
		</>
	)
}
