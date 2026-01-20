import LayoutFive from "../../components/Layout/LayoutFive";
import SliderOne from "../../components/Sections/Slider/SliderOne";
import sliderData from "../../data/slider/sliderFive.json";
import IntroductionSix from "../../components/Sections/Introduction/IntroductionSix";
import introductionSixData from "../../data/introduction/introductionSix.json";
import IntroductionSeven from "../../components/Sections/Introduction/IntroductionSeven";
import introductionSevenData from "../../data/introduction/introductionSeven.json";
import IntroductionEight from "../../components/Sections/Introduction/IntroductionEight";
import introductionEightData from "../../data/introduction/introductionEight.json";
// import TestimonialTwo from "../../components/Sections/Testimonial/TestimonialTwo";
// import testimonialOneData from "../../data/testimonial/data.json";
// import CTATwo from "../../components/Sections/CallToAction/CTATwo";
import InstagramOne from "../../components/Sections/Instagram/InstagramOne";
import Benefits from "../../components/Other/Benefits";
import IntroductionThree from "../../components/Sections/Introduction/IntroductionThree";
// import IntroductionFour from "../../components/Sections/Introduction/IntroductionFour";
import IntroductionTwo from "../../components/Sections/Introduction/IntroductionTwo";
import introductionTwoData from "../../data/introduction/introductionTwo.json";
import CTAOne from "../../components/Sections/CallToAction/CTAOne";
import IntroductionOne from "../../components/Sections/Introduction/IntroductionOne";
import introductionOneData from "../../data/introduction/introductionOne.json";
import ProductSlideOne from "../../components/Sections/ProductThumb/ProductSlide/ProductSlideOne";
import productSlideOneData from "../../data/products.json";
export default function homepage5() {
  return (
    <LayoutFive title="VIVMANA">
      <SliderOne data={sliderData} className="-style-5" />
      <IntroductionThree />
      {/*<IntroductionOne data={introductionOneData} /> */}
      <IntroductionSeven data={introductionSevenData} />
      <IntroductionSix data={introductionSixData} />
      <IntroductionTwo data={introductionTwoData} />

      <ProductSlideOne data={productSlideOneData} />
      <Benefits />



      {/*<IntroductionEight data={introductionEightData} /> */}

      {/* <IntroductionFour /> */}


      {/* <TestimonialTwo data={testimonialOneData} /> */}
      <InstagramOne singleRow />

      {/* <CTATwo /> */}
      {/*<CTAOne /> */}


    </LayoutFive>
  );
}
