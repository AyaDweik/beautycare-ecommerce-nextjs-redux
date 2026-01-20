import React from "react";
import Link from "next/link";
import Head from "next/head";
import Button from "../components/Control/Button";

export default function () {
  return (
    <>
      <Head>
        <title>خطأ في الصفحة</title>
      </Head>
      <div className="error-404" dir="rtl">
        <div className="container-full-half">
          <div className="row">
            <div className="col-12 col-md-7">
              <div className="error-404__content">
                <h2> عذراً !</h2>
                <h5>404 الصفحة غير موجودة</h5>
                <p>
                  هذه الصفحة غير متوفرة! يمكنك العودة الى الصفحة الرئيسية .
                </p>
                {/* <p>
                  This page couldn't be found! Back to home page if you like.
                  Please use search for help!
                </p> */}

                <div className="form-wrapper">
                  {/* <form>
                    <input type="text" placeholder="Enter keyword" />
                    <button className="btn -transparent">
                      <i className="fal fa-search"></i>
                    </button>
                  </form> */}
                  <Button
                    action={process.env.PUBLIC_URL + "/#index"}
                    className="-underline"
                    color="transparent"
                    content="العودة الى الصفحة الرئيسية  "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
