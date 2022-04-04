<template>
  <div id="help-conter">
    <div class="hero">
      <div class="content">
        <h1>{{ $t('Help.title') }}</h1>
        <!-- <p>{{ $t('Help.subtitle') }}</p> -->
      </div>
    </div>
    <section class="help-conter">
      <v-row justify="center">
        <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <h3>TPLUS Call Center</h3>
                <p>
                  {{ $t('Help.contact.callcenter') }}
                </p>

                <v-btn href="tel://+123" color="success">{{
                  $t('Help.contact.button')
                }}</v-btn>
              </v-col>
              <v-col cols="6">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/Customer.svg')"
                    alt="help"
                  ></v-img>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
        <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <h3>Social Media</h3>
                <p>
                  {{ $t('Help.contact.social') }}
                </p>
                <v-btn
                  fab
                  small
                  class="mx-1"
                  href="https://www.facebook.com/TPLUSLAO"
                  target="_blank"
                >
                  <v-icon>fab fa-facebook-f</v-icon>
                </v-btn>
                <v-btn
                  fab
                  small
                  class="mx-1"
                  href="https://www.youtube.com/channel/UCrP6L5Pnwy6Fvcl3MsvW4Dg"
                  target="_blank"
                >
                  <v-icon>fab fa-youtube</v-icon>
                </v-btn>
                <v-btn
                  fab
                  small
                  class="mx-1"
                  href="https://www.instagram.com/tpluslao/?hl=en"
                  target="_blank"
                >
                  <v-icon>fab fa-instagram</v-icon>
                </v-btn>
                <v-btn fab small class="mx-1">
                  <v-icon>fab fa-whatsapp</v-icon>
                </v-btn>
              </v-col>
              <v-col cols="6">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/social.svg')"
                    alt="help"
                  ></v-img>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <h2 class="text-center my-5" style="font-weight: 500">
            {{ $t('Help.contact.chatTitle') }}
          </h2>
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/chat.svg')"
                    alt="help"
                  ></v-img>
                </div>
              </v-col>
              <v-col cols="6">
                <h3>Chat Online</h3>
                <p>
                  {{ $t('Help.contact.onlineChat') }}
                </p>
                <v-btn @click="OpenChat" color="success">
                  {{ $t('Help.contact.chatbutton') }}
                </v-btn>
              </v-col>
            </v-row>
          </div>
        </v-col>
      </v-row>
    </section>
    <!-- <div class="header">
      <h3>{{ $t('Help.contact.faq') }}</h3>
    </div>
    <section class="FAQ">
      <v-row justify="center">
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <v-list flat>
            <v-list-group v-for="(item, i) in FAQ" :key="i" no-action>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-list-item-title v-text="item.title"></v-list-item-title>
                </v-list-item-content>
              </template>

              <v-list-item>
                <div class="faq-content">
                  <p>{{ item.content }}</p>
                </div>
              </v-list-item>
            </v-list-group>
          </v-list>
        </v-col>
      </v-row>
    </section> -->
    <div class="header">
      <h3>{{ $t('Help.contactForm.title') }}</h3>
    </div>
    <section class="form">
      <div class="container">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-text-field
            :label="$t('Help.contactForm.name')"
            outlined
            required
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            v-model="DataContact.name"
          ></v-text-field>
          <v-text-field
            :label="$t('Help.contactForm.email')"
            outlined
            required
            :rules="[
              $validator.simpleValid($t('Validator.require')),
              $validator.emailValid($t('Validator.email')),
            ]"
            v-model="DataContact.email"
          ></v-text-field>
          <v-select
            :items="titles"
            item-text="title"
            :label="$t('Help.contactForm.topping')"
            outlined
            required
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            v-model="DataContact.title"
          ></v-select>
          <v-textarea
            outlined
            :label="$t('Help.contactForm.description')"
            required
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            v-model="DataContact.description"
          ></v-textarea>
        </v-form>
        <div class="action">
          <v-btn
            @click.prevent="SubmitContact"
            :disabled="!valid"
            :loading="btnSending"
            color="success"
            >{{ $t('Help.contactForm.button') }}</v-btn
          >
        </div>
      </div>
    </section>
    <!-- <section class="location">
      <v-row justify="center">
        <v-col cols="12">
          <v-row>
            <v-col cols="12" sm="12" md="6" xl="6" lg="6">
              <h3>{{ $t('Help.contact.locationTitle') }}</h3>
              <p class="my-2">
                {{ $t('Help.contact.location') }}
              </p>
              <p class="my-2">ເບີໂທ 2074443222</p>
            </v-col>
            <v-col cols="12" sm="12" md="6" xl="6" lg="6">
              <div class="image">
                <v-img
                  :src="require('@/assets/images/map.svg')"
                  alt="location"
                ></v-img>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </section> -->
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'Index',
  layout: 'public',
  head() {
    return {
      title: 'Contact Us',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Contact Us',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ຕິດຕໍ່ພວກເຮົາ',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: '/Og_image.jpeg',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://tplus.la/help',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
        },
        {
          hid: `keywords`,
          name: 'keywords',
          keywords:
            'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
        },
      ],
      link: [
        {
          hid: 'canonical',
          rel: 'canonical',
          href: 'https://tplus.la/',
        },
      ],
    }
  },
  data() {
    return {
      active: false,
      valid: true,
      btnSending: false,
      titles: [],
      DataContact: {
        name: '',
        email: '',
        title: '',
        description: '',
      },
    }
  },

  mounted() {},

  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),

    SubmitContact() {
      if (this.$store.getters['user/isAuth']) {
        this.SendQuestion()
      } else {
        this.$router.push({ name: 'login-form-login' })
      }
    },

    // post contact
    async SendQuestion() {
      this.$refs.form.validate()
      this.btnSending = true
      if (this.DataContact) {
        await this.$axios
          .post('contact', {
            name: this.DataContact.name,
            email: this.DataContact.email,
            title: this.DataContact.title,
            description: this.DataContact.description,
          })
          .then((res) => {
            if (res.status == 200) {
              this.success(this.$t('Notific.success'))
              this.$refs.form.reset()
            }
            this.btnSending = false
          })
          .catch((error) => {
            this.btnSending = false
            if (error.response.status == 422) {
              this.warning(this.$t('Notific.refill.422'))
            } else {
              this.error(this.$t('Notific.500'))
            }
          })
      }
    },

    // get title contacts
    async getTitleContacts() {
      await this.$axios
        .get('titleContacts')
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data
            if (this.$store.getters.locale == 'en') {
              this.titles = data.map((item) => item.TitleContactTrans[0])
            } else {
              this.titles = data
            }
          }
        })
        .catch((error) => {
          console.log(error)
        })
    },
    OpenChat() {
      if (this.$store.getters['user/isAuth']) {
        this.$store.commit('SET_CHATAPP')
      } else {
        this.$router.push({ name: 'login-form-login' })
      }
    },
  },

  created() {
    this.getTitleContacts()
  },
}
</script>

<style lang="scss" scoped>
.hero {
  display: block;
  box-sizing: border-box;
  height: 300px;
  background-color: $primary-color;
  clip-path: ellipse(75% 100% at 50% 0%);

  .content {
    padding: 100px 0;
    text-align: center;

    h1 {
      font-size: 36px;
      font-weight: 600;
      color: $white;
      letter-spacing: 1px;
    }
    p {
      font-size: 24px;
      font-weight: 500;
      color: $white;
    }
  }
}

.help-conter {
  width: 100%;
  position: relative;
  background-color: $gray-light;
  .contact-form {
    width: 100%;
    padding: 1rem;
    background-color: $white;
    box-shadow: rgba(226, 226, 226, 0.2) 0px 2px 8px 0px;
    border-radius: 0.3rem;
    h3 {
      font-size: 24px;
      font-weight: 300;
      color: $black;
      line-height: 3rem;
    }
    p {
      font-size: 14px;
      font-weight: 500;
      color: $gray-dark;
      margin-bottom: 20px;
      line-height: 2;
    }
    .image {
      width: 60%;
      object-position: center;
      object-fit: cover;
      overflow: hidden;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.header {
  text-align: center;
  padding: 1rem 0;
  font-size: 18px;
  font-weight: 500;
}

.FAQ {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.faq-content {
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5rem;
}

.form {
  display: flex;
  justify-content: center;
  align-items: center;
  .container {
    width: 60%;
    .action {
      text-align: right;
    }
  }
}
.location {
  width: 100%;
  margin: 2rem 0;
  background-color: $gray-light;
  h2 {
    font-size: 24px;
    font-weight: 500;
    margin: 1rem 0;
    color: $black;
  }
  p {
    font-size: 14px;
    font-weight: 500;
    color: $gray-dark;
  }
  .image {
    width: 30%;
    margin: auto;
  }
}

.v-select__selection--comma {
  margin: 4px 4px 7px 0;
  overflow: auto !important;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .form {
    .container {
      width: 100%;
    }
  }

  .v-application .text-center {
    text-align: center !important;
    font-size: 18px;
  }

  .header {
    h3 {
      font-size: 18px;
    }
  }
}
</style>
