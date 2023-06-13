<template>
  <div id="Footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="mycontainer">
          <v-row>
            <v-col cols="12" lg="3" xl="3" md="3" sm="12">
              <div class="info-content">
                <v-avatar size="45" color="transparent" tile>
                  <img :src="dataInfo.websiteLogo" alt="logo-footer" />
                </v-avatar>
                <h3
                  v-if="$store.state.locale == 'la'"
                  class="my-2"
                  style="color: #000; font-weight: 500"
                >
                  {{ dataInfo.siteName }}
                </h3>
                <h3 v-else class="my-2" style="color: #000; font-weight: 500">
                  {{ tranInfo.siteName }}
                </h3>
                <div class="slogan">
                  <h3>{{ $t('Footer.slogan') }}</h3>
                </div>
                <div class="follow-us">
                  <v-btn
                    icon
                    class="follow facebook"
                    href="https://www.facebook.com/TPLUSLAO"
                    target="blank"
                  >
                    <v-icon size="15">fab fa-facebook-f</v-icon>
                  </v-btn>
                  <v-btn
                    icon
                    class="follow youtube"
                    href="https://www.youtube.com/channel/UCrP6L5Pnwy6Fvcl3MsvW4Dg"
                    target="_blank"
                  >
                    <v-icon size="15">fab fa-youtube</v-icon>
                  </v-btn>
                  <v-btn
                    icon
                    class="follow instargram"
                    href="https://www.instagram.com/tpluslao/?hl=en"
                    target="_blank"
                  >
                    <v-icon size="15">fab fa-instagram</v-icon>
                  </v-btn>
                </div>
                <!-- <h3>{{$t('Footer.tpus-queue')}}</h3>
                <div class="content">
                  <div class="image-qrcode">
                    <a href="https://queue.tplus.la:7888/?" target="_blank">
                       <v-img :src="require('@/assets/images/tplus-queue.jpeg')"></v-img>
                    </a>
                  </div>
                </div> -->
              </div>
            </v-col>
            <v-col cols="12" lg="6" xl="6" md="6" sm="12">
              <v-row>
                <v-col
                  v-for="(item, i) in $t('Footer.footerMenu')"
                  :key="i"
                  cols="4"
                  sm="4"
                  md="4"
                  xl="4"
                  lg="4"
                >
                  <div class="service menu-container">
                    <!-- <h3>{{ item.title }}</h3> -->
                    <div class="menu-item">
                      <router-link
                        :to="{ name: list.to }"
                        v-for="(list, i) in item.menu"
                        :key="i"
                      >
                        <v-icon class="icon-item">{{ list.icon }}</v-icon>
                        <span class="link">{{ list.text }}</span>
                      </router-link>
                    </div>
                  </div>
                </v-col>
                <v-col cols="4" sm="4" md="4" xl="4" lg="4">
                  <div class="menu-container">
                    <!-- <h3>{{ $t('Footer.contact') }}</h3> -->
                    <div class="menu-item">
                      <router-link :to="{ name: 'help' }">
                        <v-icon class="icon-item"
                          >mdi-card-account-phone</v-icon
                        >
                        <span class="link">{{ $t('Footer.contact') }}</span>
                      </router-link>
                    </div>
                    <div class="menu-item">
                      <a :href="`tel://+${dataInfo.phone}`">
                        <v-icon class="icon-item">mdi-phone</v-icon>
                        <span class="link"
                          >Call Center: {{ dataInfo.phone }}</span
                        >
                      </a>
                    </div>
                    <div class="menu-item">
                      <span class="item">
                        <v-icon class="icon-item">mdi-email</v-icon>
                        {{ dataInfo.email }}</span
                      >
                    </div>
                    <!-- <div class="menu-item">
                      <span class="item"><i class="fab fa-facebook-f"></i>{{ dataInfo.facebook }}</span>
                    </div> -->
                    <div class="menu-item" v-if="$store.state.locale == 'la'">
                      <span class="item">
                        <v-icon class="icon-item mr-1"
                        >mdi-home-map-marker</v-icon
                      >
                        <!-- <i class="fad fa-map-marker-alt mr-3" style="font-size: 18px"></i> -->
                        {{ dataInfo.address }}</span
                      >
                    </div>
                    <div class="menu-item" v-else>
                      <span class="item">
                          <v-icon class="icon-item">mdi-home-map-marker</v-icon>
                        {{ tranInfo.address }}</span>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" lg="3" xl="3" md="3" sm="12">
              <div class="download-app">
                <div class="content">
                  <h3>{{ $t('Footer.download') }}</h3>
                  <div class="image-qrcode">
                    <v-img
                      :src="require('@/assets/images/my-tplus.jpeg')"
                    ></v-img>
                  </div>
                </div>

                <div class="content">
                  <h3>{{ $t('Footer.tpus-queue') }}</h3>
                  <div class="image-qrcode">
                    <a href="https://queue.tplus.la:7888/?" target="_blank">
                      <v-img
                        :src="require('@/assets/images/tplus-queue.jpeg')"
                      ></v-img>
                    </a>
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>
          <div class="bottom-content">
            <div class="f-container">
              <div class="divider"></div>
              <div class="content">
                <div class="copy-right">
                  <h4>
                    TPLUS LAOS <i class="fas fa-copyright"></i>
                    {{ new Date().getFullYear() }}
                  </h4>
                </div>
                <div class="policy">
                  <router-link :to="{name:'privacy-policy'}">
                    <span>{{ $t('Footer.policy') }}</span>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Footer',

  data() {
    return {
      dataInfo: {},
      tranInfo: {},
    }
  },
  created() {
    this.fatchInfo()
  },

  mounted() {},

  methods: {
    async fatchInfo() {
      await this.$axios
        .get(`siteInfo`)
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data.map((item, i) => item)
            this.dataInfo = data.find((item) => item)
            this.$store.dispatch({
              type: 'set_webLogo',
              img: this.dataInfo.websiteLogo,
            })
            if (this.$store.getters.locale == 'en') {
              this.tranInfo = data.find(
                (item) => item.SiteInfoTrans
              ).SiteInfoTrans[0]
            }
          }
        })
        .catch((error) => {
          console.log('error', error)
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.footer-container {
  width: 100%;
  background-image: url('~/assets/images/Bg-Footer.svg');
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  justify-content: flex-end;
  align-items: center;

  .footer-content {
    width: 90%;
    padding: 2rem 0;

    .info-content {
      text-align: center;
      .slogan {
        margin: 0.5rem 0;
        h3 {
          font-size: 16px;
          font-weight: 500;
          color: $black;
        }
      }

      h3 {
        font-size: 18px;
        color: $black;
        font-weight: 500;
      }
      .content {
        padding: 10px 0;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;

        .image-qrcode {
          width: 80px;
          height: 80px;
          border-radius: 2px;
        }
      }

      .follow-us {
        width: 100%;
        margin-bottom: 20px;

        .follow.facebook {
          background-color: #1b9cfc;
          margin-right: 0.5rem;
          color: $white;
        }
        .follow.youtube {
          background-color: #ff3838;
          margin-right: 0.5rem;
          color: $white;
        }
        .follow.instargram {
          background-color: #262626;
          margin-right: 0.5rem;
          color: $white;
        }
      }
    }

    .menu-container {
      width: 100%;
      margin-top: 50px;

      h3 {
        font-size: 18px;
        color: $black;
        font-weight: 500;
      }

      .menu-item {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin: 0.5rem 0;
        span.link,
        .icon-item {
          font-size: 14px;
          font-weight: 500;
          transition: 0.3s ease;
          color: $black;

          &:hover,
          .icon-item {
            color: $white;
          }
        }
        .item {
          width: 100%;
          font-size: 13px;
          font-weight: 500;
          transition: 0.3s ease;
          color: $black;
          display: inline-flex;
          flex-wrap: wrap;
        }
      }
    }

    .download-app {
      width: 100%;
      padding-top: 3rem;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;

      .content {
        padding: 10px 0;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        h3 {
          font-size: 18px;
          color: $black;
          font-weight: 500;
        }
        .image-qrcode {
          width: 70px;
          height: 70px;
          border-radius: 2px;
        }
      }
    }

    .bottom-content {
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: flex-end;
      .f-container {
        width: 80%;
        .divider {
          width: 100%;
          display: inline-block;
          border: 0.5px solid $primary-color;
          background-color: $primary-color;
        }

        .content {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 1rem;

          .copy-right {
            text-align: center;
            padding: 0.5rem 0;

            h4,
            i {
              font-size: 14px;
              font-weight: 500;
              color: $black;
            }
          }
          .policy {
            z-index: 10001;
            span {
              font-size: 14px;
              color: $black;
              margin: 0 1rem;
              cursor: pointer;
              transition: 0.3s ease;

              &:hover {
                color: $white;
              }
            }
          }
        }
      }
    }
  }
}

@media (max-width: 912px) {
  .footer-container {
    .footer-content {
      width: 100%;
      padding: 2rem 10px;
      .info-content {
        text-align: center;

        .content {
          display: flex;
          justify-content: flex-start;
          align-items: center;
        }
      }

      .download-app {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: flex-start;
        margin: 0;
        padding: 0;

        .content {
          display: flex;
          justify-content: center;
          align-items: center;

          h3 {
            font-size: 14px;
            font-weight: 500;
            color: $black;
            margin: 10px 0;
          }
        }
      }

      .bottom-content {
        .f-container {
          width: 100%;
          .content {
            justify-content: center;
          }
        }
      }

      .menu-container {
        margin-top: 0;
      }
    }
  }
}
</style>
