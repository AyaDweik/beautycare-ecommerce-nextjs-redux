import React from "react";
import SectionTitleOne from "../SectionTitle/SectionTitleOne";
import Link from "next/link";

export default function IntroductionSix({ data }) {
  return (
    <div className="introduction-six">
      <div className="container">
        <SectionTitleOne align="center"> أفضل ٣ زيوت لاستعمالها مع الجواشا</SectionTitleOne>
        <div className="introduction-six__wrapper">
          <div className="row">
            {data.map((item, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="introduction-six__wrapper__item">
                  <div className="introduction-six__wrapper__item__image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="introduction-six__wrapper__item__content" >
                  
                      <a>{item.title}</a>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
