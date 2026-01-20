import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html lang="en">
        <Head>
        <meta
          name="description"
          content="Guasha - أداة لتدليك وشد الجلد
          استعادة نضارة وحياة بشرتك في المنزل دون استخدام المواد الكيميائية التي تضر الجلد والحصول على جلسات باهظة الثمن خارج المنزل."

        />
                       
                        <meta name="author" content="VIVMANA"></meta>

          {/* <meta
            name="Description"
            content="Eliah - React NextJs Beauty Salon & Cosmetic Shop Template"
          /> */}
          <link rel="icon" href="/fav.png" />
          <link
            href="https://kit-pro.fontawesome.com/releases/v5.13.0/css/pro.min.css"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Spartan:wght@400;500;600;700;800;900&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Cambay:wght@400;700&display=swap"
            rel="stylesheet"
          />
          {/* <script src="https://www.paypal.com/sdk/js?client-id=Ab6Omj9EwQWSczLpzQg4lCuxx7WF9r_q1xhOwylk3I-hc6rr-2cy6BIsV1-pYlC0jqcWJF3VFJeOiA8f"></script> */}
          <script src="https://www.paypal.com/sdk/js?client-id=AdFl8CueHnNnYHjpD9ZrxXqAv5o4oLtK7HxEtN3C0KYLzgoF3EMRdVTIyn5rn8Cb4CzvmQPZk8I8wIcU&currency=ILS&disable-funding=credit,card" ></script>
          {/* <link
             href= "https://www.paypal.com/sdk/js?client-id=Ab6Omj9EwQWSczLpzQg4lCuxx7WF9r_q1xhOwylk3I-hc6rr-2cy6BIsV1-pYlC0jqcWJF3VFJeOiA8f"
             rel ="javascript"
          /> */}

        </Head>
        <body>
          <Main />
          <div id="nav-full" />
          <div id="nav-sidebar" />
          <div id="cart-sidebar" />
          <div id="overlay" />
          <div id="modal" />
          <NextScript />
          <script async src='https://stackwhats.com/pixel/76537cd7985e15f93b3b5280083d05'></script>

        </body>
      </Html>
    );
  }
}

export default MyDocument;
