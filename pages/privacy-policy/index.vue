<template>
  <v-card>
    <Navbar class="mb-14" />
    <div class="banner">
        <div class="text-center content">
            <h1 class="mb-3">Privacy Policy</h1>
            <h2>TPLUS Digital Sole Co,Ltd</h2>
        </div>
    </div>
    <v-card-text class="grey lighten-4">
      <v-sheet max-width="100%" height="100%" class="mx-auto">
        <hr class="shadow-slate-300" />
        <div class=" font-size">
          <h2 class="text-center mt-10 mb-10">
            Privacy Policy TPLUS Digital Sole Company Limited
          </h2>
          <div>
            <p>Last modified: 17 Jan. 2022</p>
            <p>
              This Privacy Policy applies to all of the products, services and
              websites offered by TPLUS Digital Sole Company Limited
            </p>
            <p>
              Sometimes, we may post product specific privacy notices to explain
              our products in more detail.
            </p>
            <p>
              If you have any questions about this Privacy Policy, please feel
              free to contact us at: commercial.update@tplus.la
            </p>
            <p>Information we collect and how we use it:</p>
            <p>We may collect the following types of information:</p>
            <p>
              Information you provide: When you sign up for our products, we ask
              you for personal information, such as name, email or zip code. We
              may combine the information you submit to provide you with a
              better experience and to improve the quality of our products.
              Location data: We offer location-enabled services and products. If
              you use those services or products, TPLUS Digital Sole Company
              Limited may receive information about your actual location or
              information that can be used to approximate a location. Crash and
              usage data: If you access to our products, TPLUS Digital Sole
              Company Limited may receive anonymous crash and usage data of your
              device and apps. Other sites : This Privacy Policy applies to
              TPLUS Digital Sole Company Limited’s services, products and
              websites only.
            </p>
            <p>
              In addition to the above, we may use the information we collect
              to:
            </p>
            <p>
              Provide, maintain, protect, and improve our services and develop
              new services; and Protect the rights or property or information of
              our users. If we use this information in a manner different than
              the purpose for which it was collected, then we will ask for your
              consent prior to such use.
            </p>
            <p>
              TPLUS Digital Sole Company Limited processes personal information
              on our servers in the Lao PDR and in other countries. In some
              cases, we process personal information outside your own country.
            </p>
            <p>Information sharing</p>
            <p>
              TPLUS Digital Sole Company Limited only shares personal
              information with other companies or individuals outside of TPLUS
              Digital Sole Company Limited in the following limited
              circumstances:
            </p>
            <p>
              We have your consent. We require opt-in consent for the sharing of
              any sensitive personal information. We provide such information to
              our subsidiaries, affiliated companies or other trusted businesses
              or persons for the purpose of processing personal information on
              our behalf. We require that these parties agree to process such
              information based on our instructions and in compliance with this
              Privacy Policy and any other appropriate confidentiality and
              security measures.
            </p>
            <p>
              We have a good faith belief that access, use, preservation or
              disclosure of such information is reasonably necessary to (a)
              satisfy any applicable law, regulation, legal process or
              enforceable governmental request, (b) enforce applicable Terms of
              Service, including investigation of potential violations thereof,
              (c) detect, prevent, or otherwise address fraud, security or
              technical issues, or (d) protect against harm to the rights,
              property or safety of TPLUS Digital Sole Company Limited, its
              users or the public as required or permitted by law. If TPLUS
              Digital Sole Company Limited becomes involved in a merger,
              acquisition, or any form of sale of some or all of its assets, we
              will ensure the confidentiality of any personal information
              involved in such transactions and provide notice before personal
              information is transferred and becomes subject to a different
              privacy policy.
            </p>
            <p>Information security</p>
            <p>
              We take appropriate security measures to protect against
              unauthorized access to or unauthorized alteration, disclosure or
              destruction of data. These include internal reviews of our data
              collection, storage and processing practices and security
              measures, including appropriate encryption and physical security
              measures to guard against unauthorized access to systems where we
              store personal data.
            </p>
            <p>
              We restrict access to personal information to employees,
              contractors and agents who need to know that information in order
              to process it on our behalf. These individuals are bound by
              confidentiality obligations and may be subject to discipline,
              including termination and criminal prosecution, if they fail to
              meet these obligations.
            </p>
            <p>Changes to this Privacy Policy</p>
            <p>
              Please note that this Privacy Policy may change from time to time.
              We will not reduce your rights under this Privacy Policy without
              your explicit consent. We will post any Privacy Policy changes on
              this page and, if the changes are significant, we will provide a
              more prominent notice (including, for certain services, email
              notification of Privacy Policy changes).
            </p>
            <p class="mt-10">Last version</p>
            <p>TPLUS Digital Sole Company Limited</p>
            <p>Jan. 2022</p>
            <br />
          </div>
        </div>
      </v-sheet>
    </v-card-text>
    <Footer />
  </v-card>
</template>
<script>
import Navbar from '../../components/Navbar.vue'
import Footer from '../../components/Footer.vue'
export default {
  name: 'popup',
  components: {
    Navbar,
    Footer,
  },
  data() {
    return {}
  },
}
</script>
<style lang="scss" scoped>
.banner {
  width: 100%;
  height: 300px;
  background-image: url('@/assets/images/About-us.svg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  justify-content: center;
  align-items: center;
  .content {
    width: 80%;
    text-align: center;
    h1 {
      font-size: 36px;
      font-weight: 600;
      line-height: 2;
    }

    h2 {
      font-size: 24px;
      font-weight: 600;
    }
  }
}

.font-size {
  font-size: 16px;
  padding: 0 1rem;
}
</style>
