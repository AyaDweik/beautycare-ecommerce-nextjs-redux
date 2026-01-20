import { useForm } from "react-hook-form";

import SectionTitleOne from "../SectionTitle/SectionTitleOne";

export default function CTAOne() {
  const { register, handleSubmit, watch, errors } = useForm({
    mode: "onChange",
  });
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div id='CTAOne'
      className="cta -style-1" 
      style={{ backgroundImage: 'url("/assets/images/cta/CTAOne/1.png")' }}
    >
      <div className="container" dir='rtl'>
        <div className="row">
          <div className="col-12 col-md-6 mx-auto">
            <div className="cta__form">
              <SectionTitleOne align="center" spaceBottom="1.875em">
 اشتري الان              </SectionTitleOne>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="cta__form__detail"
              >
                <div className="input-validator">
                  <input
                    type="text"
                    placeholder="اسمك "
                    name="name"
                    ref={register({ required: true })}
                  />
                  {errors.name && (
                    <span className="input-error">
                      الرجاء ادخال اسم صحيح
                    </span>
                  )}
                </div>
                <div className="input-validator">
                  <input
                    type="text"
                    placeholder="رقم الهاتف "
                    name="phone"
                    ref={register({ required: true })}
                  />
                  {errors.phone && (
                    <span className="input-error">
                      Please provide a valid phone number
                    </span>
                  )}
                </div>
                <div className="input-validator">
                  <select
                    name="service"
                    ref={register({ required: true })}
                    className="customed-select"
                    defaultValue=""
                  >
                    <option value="" hidden>
                      اختر لون المنتج  
                    </option>
                    {["أبيض", "وردي", ].map((item, index) => (
                      <option key={index} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <span className="input-error">Please choose a service</span>
                  )}
                </div>
                <div className="input-validator">
                  <select
                    name="date"
                    ref={register({ required: true })}
                    className="customed-select"
                    defaultValue=""
                  >
                    <option value="" hidden>
                      اختر طريقة الدفع
                    </option>
                    {["Yesterday", "Today", "Tomorow"].map((item, index) => (
                      <option key={index} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.date && (
                    <span className="input-error">Please choose a date</span>
                  )}
                </div>
                <button className="btn -light-red">حفظ</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
