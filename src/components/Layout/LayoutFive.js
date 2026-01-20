import Head from "next/head";

import withScrollFixed from "../../common/withScrollFixed";
import FooterOne from "../Footer/FooterOne";
import HeaderFive from "../Header/HeaderFive";

let ScrollFixedHeader = withScrollFixed(HeaderFive);

export default function LayoutFive(props) {
  return (
    <>
      <Head>
        <title>{props.title || "Vivmana | Skin Care"}</title>
      </Head>
      <ScrollFixedHeader container={props.container} />
      {props.children}
      <FooterOne />
    </>
  );
}
