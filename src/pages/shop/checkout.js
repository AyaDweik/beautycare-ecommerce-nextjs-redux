import Link from "next/link";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {  useDispatch } from "react-redux";
import LayoutFour from "../../components/Layout/LayoutFour";
import { Breadcrumb, BreadcrumbItem } from "../../components/Other/Breadcrumb";
import InstagramTwo from "../../components/Sections/Instagram/InstagramTwo";
import { formatCurrency, formatSingleNumber } from "../../common/utils";
import { calculateTotalPrice } from "../../common/shopUtils";
import { toast } from "react-toastify";

//firebase import : 
import { db } from "../../../firebaseinit";
import { collection , addDoc } from "firebase/firestore"
import { useState , useEffect } from "react";

import { PayPalButton } from "react-paypal-button-v2";
import {
  removeFromCart,
  removeAllFromCart,
  increaseQuantityCart,
  decreaseQuantityCart,
} from "../../redux/actions/cartActions";
import cart from "./cart";

export default function () {

  const cartState = useSelector((state) => state.cartReducer);
  const dispatch = useDispatch();

  // Getting the cart Details to add to the database  
  var details= " ";
  var i = 1;
  cartState.map((item)=> {
    details += "<= Item "+ i++ +": "+ "=> " + item.name +" __Quantity: "+ formatSingleNumber(item.cartQuantity) + " "+" __Price: "+formatCurrency(item.price * item.cartQuantity)+" ";

  });
// console.log("Details are : ", details);
 

//=== To Clear The Cart sfter submitting the form=========== 

  const removeAllProduct = () => {
    dispatch(removeAllFromCart());
    return toast.success("تمت عملية الدفع بنجاح, شكرا لثقتم بنا. ");
  };

// ===Get The Full Price From The cart=============

  const famount = calculateTotalPrice(cartState, true);
  // console.log(famount);
  // console.log(typeof(famount));
  var feamount = famount.substr(0,famount.length-1);
  feamount = feamount.trim();
  // console.log("amount after trimming it " , feamount);


  const { register, handleSubmit, errors } = useForm();
  const {
    register: couponRegister,
    handleSubmit: couponHandleSubmit,
    errors: couponErrors,
  } = useForm();
  
  // =================Form Handling here============ 
  const onSubmit = (data) =>{

    
    // console.log(data);
    //radio Button Handler: 
      // const rad = data.paypal;
      // console.log("paypal Option :" , rad);
      // console.log("On Recieve Option : " , data.onrecieve);
    var recieve = " ";
    if( data.onrecieve == "on")
    recieve = "On Recieve / عند الاستلام";
    else 
        recieve = "paypal / باي بال";
    // console.log("Recieve Value = " , recieve);
    // firebase try to add new collection : 
   addDoc(collection(db, "orders"),
    {
      name : data.firstName +" "+ data.lastName,
      email : data.contact,
      phoneNumber : data.phoneNumber,
      addres : "  ::Country : " + data.country+"   ::Town : "+ data.town ,
      streetAddress : data.streetAddress,
      appartment : data.apartment,
      payment : recieve,
      zipCode : data.zip, 
      totalToPay : feamount, 
      details : details,
      createdAt : new Date(),
  });
  // console.log("added a new collection Successfully");
  removeAllProduct();
//  setTimeout(() =>  window.location.reload(), 3000);
// redirect to google after 5 seconds
window.setTimeout(function() {
  window.location.href = process.env.PUBLIC_URL +'../#index';
}, 3000);
 
  

  }
  const onCouponSubmit = (data) => console.log("");

    //====================paypal testing here=========================
  // Client id for paypal 
  // Ab6Omj9EwQWSczLpzQg4lCuxx7WF9r_q1xhOwylk3I-hc6rr-2cy6BIsV1-pYlC0jqcWJF3VFJeOiA8f
  
 
  return (
    
    <LayoutFour title=" اجراءات الدفع | VIVMANA">
      <Breadcrumb title=" اجراءات الدفع">
        {/* <BreadcrumbItem name="Home" />
        <BreadcrumbItem name="Shop" />
        <BreadcrumbItem name="Checkout" current /> */}
      </Breadcrumb>
      <div className="checkout">
        <div className="container">
          <div className="row">
            <div className="col-12  col-lg-8">
              {/* {scriptLoaded ? (
                <PayPalButton 
                  amount="10"
                  onSuccess = {(details, data) =>{
                    console.log(details);
                  }}
                />
              ) : (
                <span>Loading...</span>
              )} */}
      
              <form dir="rtl">
                <div className="checkout__form">
                  <div className="checkout__form__contact">
                    <div className="checkout__form__contact__title">
                      <h5 className="checkout-title">معلومات الاتصال</h5>
                      {/* <p>
                        Already have an account?
                        <Link href={process.env.PUBLIC_URL + "#"}>
                          <a>Login</a>
                        </Link>
                      </p> */}
                    </div>
                    <div className="input-validator">
                      <input
                        type="text"
                        name="contact"
                        ref={register({ required: true })}
                        placeholder="البريد الالكتروني "
                      />
                      {errors.contact && (
                        <span className="input-error">
                          الرجاء ادخال البريد الالكتروني
                        </span>
                      )}
                    </div>

                    <div className="input-validator">
                      <input
                        type="text"
                        name="phoneNumber"
                        ref={register({ required: true })}
                        placeholder="رقم الهاتف "
                      />
                      {errors.contact && (
                        <span className="input-error">
                          الرجاء ادخال رقم الهاتف
                        </span>
                      )}
                    </div>
                    {/* <label className="checkbox-label" htmlFor="subcribe-news">
                      <input
                        type="checkbox"
                        id="subcribe-news"
                        name="subcribeNews"
                        ref={register}
                      />
                      Keep me up to dateon news and exclusive offers
                    </label> */}
                  </div>
                  <div className="checkout__form__shipping">
                    <h5 className="checkout-title">عنوان الشحن \ التوصيل </h5>
                    <div className="row">
                      <div className="col-12 col-md-6">
                        <div className="input-validator">
                          <label>
                            الاسم الشخصي <span>*</span>
                            <input
                              type="text"
                              name="firstName"
                              ref={register({ required: true })}
                            />
                          </label>
                          {errors.firstName && (
                            <span className="input-error">
                              الرجاء ادخال الاسم الشخصي
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="input-validator">
                          <label>
                            اسم العائلة <span>*</span>
                            <input
                              type="text"
                              name="lastName"
                              ref={register({ required: true })}
                            />
                          </label>
                          {errors.lastName && (
                            <span className="input-error">
                              الرجاء ادخال اسم العائلة
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-validator">
                          <label>
                            اسم المدينة <span>*</span>
                            <input
                              type="text"
                              name="country"
                              ref={register({ required: true })}
                            />
                          </label>
                          {errors.country && (
                            <span className="input-error">
                              الرجاء ادخال اسم المدينة
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-validator">
                          <label>
                            العنوان <span>*</span>
                            <input
                              type="text"
                              name="streetAddress"
                              ref={register({ required: true })}
                              placeholder="اسم الشارع"
                            />
                            <input
                              type="text"
                              name="apartment"
                              ref={register({ required: false })}
                              placeholder="شقة، جناح، وحدة الخ (اختياري )"
                            />
                          </label>
                          {errors.streetAddress || errors.apartment ? (
                            <span className="input-error">
                              الرجاء ادخال العنوان
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-validator">
                          <label>
                            البلدة \ القرية <span>*</span>
                            <input
                              type="text"
                              name="town"
                              ref={register({ required: true })}
                            />
                          </label>
                          {errors.town && (
                            <span className="input-error">
                              الرجاء ادخال اسم البلدة \ القرية
                            </span>
                          )}
                        </div>
                      </div>
                      {/* <div className="col-12">
                        <div className="input-validator">
                          <label>
                            Country/State <span>*</span>
                            <input
                              type="text"
                              name="state"
                              ref={register({ required: true })}
                            />
                          </label>
                          {errors.state && (
                            <span className="input-error">
                              Please provide your country/State
                            </span>
                          )}
                        </div>
                      </div> */}
                      <div className="col-12">
                        <div className="input-validator">
                          <label>
                          الرمز البريدي \ ZIP <span>*</span>
                            <input
                              type="text"
                              name="zip"
                              ref={register({ required: true })}
                            />
                          </label>
                          {errors.zip && (
                            <span className="input-error">
                              الرجاء ادخال الرمز البريدي
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-validator">
                          <label>
                            ملاحظات
                            <input
                              type="text"
                              name="note"
                              placeholder="ملاحظة حول طلبك ، على سبيل المثال ، علامة خاصة للتسليم"
                              ref={register()}
                            />
                          </label>
                        </div>
                      </div>
                      <div className=" btnn col-12 col-lg-6 offset-2">

                       <div className="checkout__total__price" >

                         <div className="checkout__total__price__payment">
                     
                          <h5>طريقة الدفع  </h5>
                            <PayPalButton 
                                amount = {feamount}
                                currency = "ILS"
                                onSuccess = {(details, data) =>{

                                toast.success("تم الدفع بنجاح, الرجاء اكمال تعب~ة التفاصيل ليتم التواصل معك بأرسع وقت.")

                                }}

                                options={{

                                  clientId: "AdFl8CueHnNnYHjpD9ZrxXqAv5o4oLtK7HxEtN3C0KYLzgoF3EMRdVTIyn5rn8Cb4CzvmQPZk8I8wIcU"
                                }}
                              />

                        <br></br>

                        <label className="checkbox-label rad-chk" htmlFor="onrecieve">
                         
                          <input
                            type="radio"
                            id="onrecieve"
                            name="paypal"
                            name="onrecieve"
                            
                            ref={register}
                          />
                          &nbsp;<span className="sp">عند </span>الاستلام 
                        </label>

                        
                      </div>
                      
                      
                    </div>

                    <button
                      className="btn -red"
                      onClick={handleSubmit(onSubmit)}
                    >
                      تأكيد الطلب
                    </button>

                      </div>
                      
                    </div>
                  
                  </div>
                </div>
              </form>
            </div>
            <div className="col-12 col-lg-4">
              <div className="row">
                <div className="col-12 col-md-6 col-lg-12 ml-auto">
                  <div className="checkout__total" dir="rtl">
                    <h5 className="checkout-title">طلبك</h5>
                    <form
                      className="checkout__total__coupon"
                      onSubmit={couponHandleSubmit(onCouponSubmit)}
                    >
                     
                    </form>

                    
                    <div className="checkout__total__price" >
                      <h5>المنتج</h5>
                      <table>
                        <colgroup>
                          <col style={{ width: "70%" }} />
                          <col style={{ width: "30%" }} />
                        </colgroup>
                        <tbody>
                          {cartState.map((item) => (
                            <tr key={item.cartId}>
                              <td>
                                <span>
                                  {formatSingleNumber(item.cartQuantity)}
                                </span>{" "}
                                x {item.name}
                              </td>
                              <td>
                                {formatCurrency(item.price * item.cartQuantity)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="checkout__total__price__total-count">
                        <table>
                          <tbody>
                            {/* <tr>
                              <td>المبلغ الفرعي</td>
                              <td>{calculateTotalPrice(cartState, true)}</td>
                            </tr> */}
                            <tr>
                              <td>المبلغ الكلي</td>
                              <td>{calculateTotalPrice(cartState, true)}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>


                      
                      {/* <div className="checkout__total__price__payment">
                     
                         <h5>طريقة الدفع  </h5>
                         <PayPalButton 
                            amount = {feamount}
                            currency = "ILS"
                            onSuccess = {(details, data) =>{

                            toast.success("تم الدفع بنجاح, الرجاء اكمال تعب~ة التفاصيل ليتم التواصل معك بأرسع وقت.")

                             }}

                            options={{

                              clientId: "AdFl8CueHnNnYHjpD9ZrxXqAv5o4oLtK7HxEtN3C0KYLzgoF3EMRdVTIyn5rn8Cb4CzvmQPZk8I8wIcU"
                            }}
                          />
                        <br></br>

                        <label className="checkbox-label rad-chk" htmlFor="onrecieve">
                         
                          <input
                            type="radio"
                            id="onrecieve"
                            name="paypal"
                            name="onrecieve"
                            
                            ref={register}
                          />
                          &nbsp;<span className="sp">عند </span>الاستلام 
                        </label>
                      </div> */}
                    </div>
                    {/* <button
                      className="btn -red"
                      onClick={handleSubmit(onSubmit)}
                    >
                      تأكيد الطلب
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <InstagramTwo /> */}
    </LayoutFour>
  );
}
