import SectionTitleOne from "../../SectionTitle/SectionTitleOne";
import Button from "../../../Control/Button";

import ProductSlider from "../Elements/ProductSlider";
import { PrevArrow, NextArrow } from "../../../Other/SliderArrow";

export default function ProductSlideOne({ data }) {
  const settings = {
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    className: "product-slide__wrapper",
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1170,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <div className="product-slide" id='order' dir='rtl'>
      <div className="container">
        <SectionTitleOne align="center" spaceBottom="50px">
          <Button
              action={process.env.PUBLIC_URL + "/shop/fullwidth-4col"}
              color="transparent"
              
              content="  تسوقي هنا"
            />    
        </SectionTitleOne>

        <ProductSlider data={data} sliderSettings={settings} />
        <div className="text-center">
        <SectionTitleOne align="center" spaceBottom="50px">
          <Button
              action={process.env.PUBLIC_URL + "/shop/fullwidth-4col"}
              color="transparent"
              
              content="عرض جميع المنتجات"
              />    
        </SectionTitleOne>
          {/* <Button
            action={process.env.PUBLIC_URL + "/shop/fullwidth-4col"}
            color="transparent"
            className="-underline"
            content="عرض جميع المنتجات"
          /> */}
        </div>
      </div>
    </div>
  );
}

