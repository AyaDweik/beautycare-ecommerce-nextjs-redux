import LayoutFour from "../../components/Layout/LayoutFour";
import { Breadcrumb, BreadcrumbItem } from "../../components/Other/Breadcrumb";
import IntroductionOne from "../../components/Sections/Introduction/IntroductionOne";
import introductionOneData from "../../data/introduction/introductionOne.json";
import IntroductionTwo from "../../components/Sections/Introduction/IntroductionTwo";
import introductionTwoData from "../../data/pages/about.json";
import TestimonialOne from "../../components/Sections/Testimonial/TestimonialOne";
import testimonialOneData from "../../data/testimonial/data.json";
import Benefits from "../../components/Other/Benefits";
import IntroductionNine from "../../components/Sections/Introduction/IntroductionNine";
import InstagramTwo from "../../components/Sections/Instagram/InstagramTwo";

export default function () {
  return (
    <LayoutFour title="Vivmana Privacy Policy">
      <Breadcrumb title="Privacy Policy">
        <BreadcrumbItem name="Home" />
        <BreadcrumbItem name="Privacy Policy" current />
      </Breadcrumb>
      {/* <IntroductionOne data={introductionOneData} /> */}
      {/* <IntroductionTwo data={introductionTwoData} style={{ marginBottom: 0 }} /> */}
      {/* <TestimonialOne
        data={testimonialOneData}
        style={{ backgroundColor: "#fff", marginBottom: 0 }}
      /> */}
      {/* <IntroductionNine /> */}
      {/* <Benefits /> */}
      {/* <InstagramTwo /> */}

      <div class="container">
        <h1>Vivmana Privacy Policy</h1>
        <p><strong>Effective Date:</strong> 2024-08-06</p>

        <p>Vivmana ("Vivmana," "we," "us," or "our") is committed to protecting the privacy of our users ("users," "you," or "your"). This Privacy Policy explains how we collect, use, disclose, and protect your information when you use our mobile application, Vivmana (the "App"). By using the App, you consent to the data practices described in this policy.</p>

        <h2>Information Collection and Use</h2>
        <p>The Application collects information when you download and use it. This information may include:</p>
        <ul>
            <li><strong>Personal Information:</strong> When you create an account on Vivmana, you may provide us with certain personal information, such as your name, email address, phone number, and payment information.</li>
            <li><strong>Usage Data:</strong> We collect information about your activity on the App, such as the barbers you book appointments with, the services you request, and the date and time of your appointments.</li>
            <li><strong>Device Information:</strong> We collect information about the device you use to access the App, such as the device type, operating system, IP address, and unique device identifier.</li>
        </ul>
        <p>The Application does not gather precise information about the location of your mobile device.</p>
        <p>We use the information collected to:</p>
        <ul>
            <li>Provide and operate the App</li>
            <li>Process your appointment bookings and payments</li>
            <li>Send you promotional communications, such as discounts and special offers (with your consent)</li>
            <li>Respond to your inquiries and requests</li>
            <li>Improve the App and our services</li>
            <li>Analyze how you use the App</li>
        </ul>

        <h2>Third Party Access</h2>
        <p>Only aggregated, anonymized data is periodically transmitted to external services to aid in improving the Application and our services. We may share your information with third parties as described in this privacy statement. The Application utilizes third-party services that have their own Privacy Policy regarding data handling. Below are links to the Privacy Policy of third-party service providers used by the Application:</p>
        <ul>
            <li><a href="https://policies.google.com/privacy">Google Play Services</a></li>
        </ul>

        <h2>Opt-Out Rights</h2>
        <p>You can stop all collection of information by the Application easily by uninstalling it. You may use the standard uninstall processes available as part of your mobile device or via the mobile application marketplace or network.</p>

        <h2>Data Retention Policy</h2>
        <p>We will retain User Provided data for as long as you use the Application and for a reasonable time thereafter. If you'd like us to delete User Provided Data that you have provided via the Application, please contact us at <a href="mailto:vivmana.dev@gmail.com">vivmana.dev@gmail.com</a> and we will respond in a reasonable time.</p>

        <h2>Children</h2>
        <p>We do not use the Application to knowingly solicit data from or market to children under the age of 13. If we discover that a child under 13 has provided personal information, we will immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us at <a href="mailto:vivmana.dev@gmail.com">vivmana.dev@gmail.com</a> so that we can take the necessary actions.</p>

        <h2>Security</h2>
        <p>We are concerned about safeguarding the confidentiality of your information. We provide physical, electronic, and procedural safeguards to protect information we process and maintain.</p>

        <h2>Changes</h2>
        <p>This Privacy Policy may be updated from time to time for any reason. We will notify you of any changes to the Privacy Policy by updating this page. You are advised to consult this Privacy Policy regularly for any changes, as continued use is deemed approval of all changes.</p>

        <h2>Your Consent</h2>
        <p>By using the Application, you consent to the processing of your information as set forth in this Privacy Policy now and as amended by us.</p>

        <h2>Contact Us</h2>
        <p>If you have any questions regarding privacy while using the Application, or have questions about our practices, please contact us via email at <a href="mailto:vivmana.dev@gmail.com">vivmana.dev@gmail.com</a>.</p>
    </div>




    </LayoutFour>
  );
}
