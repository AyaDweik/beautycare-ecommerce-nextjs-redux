import Link from "next/link";

// import SubcribeEmail from "../Other/SubcribeEmail";

import SocialIcons from "../Other/SocialIcons";
import footerLinks from "../../data/footer/links.json";
import footerInfomation from "../../data/footer/info.json";

export default function FooterOne() {
  return (
    <div className="footer-one">
      <div className="container" dir='rtl'>
        <div className="footer-one__header">
          <div className="footer-one__header__logo">
              <a>
                <img
                  src={process.env.PUBLIC_URL + "/assets/images/logo.png"}
                  alt="Logo"
                />
              </a>
          </div>
          {/* <div className="footer-one__header__newsletter">
            <span>Subscribe Newletter:</span>
            <SubcribeEmail
              mailchimpUrl="https://jster.us7.list-manage.com/subscribe/post?u=ed40c0084a0c5ba31b3365d65&id=ec6f32bf5e"
              placeholder="Enter your email"
              btnContent={<i className="fas fa-paper-plane" />}
              className="footer-one-newsletter"
            />
          </div> */}
          <div className="footer-one__header__social">
            <SocialIcons className="-border" />
          </div>
        </div>

        
     
        
        
        <div className="footer-one__body">
          <div className="row">
            <div className="col-5 offset-4 col-md-6 col-lg-4">
              <div className="footer__section -info">
                <h5 className="footer-title">رقم الهاتف</h5>
               
               
                <a target="_blank" className="fotemail"  dir="ltr"  href="tel:+972-54-979-4600">
                 + 972-54-979-4600 
                </a>
                
                
              </div>
            </div>
            <div className="col-5 col-md-6 col-lg-4">
              <div className="footer__section -info">
                <h5 className="footer-title">البريد الالكتروني</h5>
               
               
                <a target="_blank"  className="fotemail" href="mailto:vivmana.youmana@gmail.com">
                 vivmana.youmana@gmail.com 
                </a>
                
                
              </div>
            </div>
       
        
          </div>
        </div>

      </div>
      <div className="footer-one__footer">
        <div className="container ">
          <div className="footer-one__footer__wrapper  ">
            <p  className='copyright'><a href='https://www.mass-dev.com' className="fotemail"> © Copyright 2021 massDev</a></p>
            {/* <ul>
              {footerLinks.creditLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.to}>
                    <a>{link.name}</a>
                  </Link>
                </li>
              ))}
            </ul> */}
          </div>
        </div>
      </div>
    </div>
  );
}
