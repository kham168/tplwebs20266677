<template>
  <div id="Footer">
    <div class="footer-container">
      <div class="footer-content">
        <v-row>
          <v-col cols="12" lg="3" xl="3" md="3" sm="12">
            <v-avatar size="60" color="red" tile>
              <img src="~/assets/images/logo.png" alt="logo-footer" />
            </v-avatar>
            <div class="slogan">
              <h3>{{ $t('Footer.slogan') }}</h3>
            </div>
            <div class="follow-us">
              <v-btn icon class="follow">
                <v-icon size="15">fab fa-facebook-f</v-icon>
              </v-btn>
              <v-btn icon class="follow">
                <v-icon size="15">fab fa-youtube</v-icon>
              </v-btn>
              <v-btn icon class="follow">
                <v-icon size="15">fab fa-instagram</v-icon>
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" lg="6" xl="6" md="6" sm="12"> </v-col>
          <v-col cols="12" lg="3" xl="3" md="3" sm="12">
            <div class="download-app">
              <h3>{{ $t('Footer.download') }}</h3>
              <div class="content">
                <a href="#" class="app-link">
                  <v-img
                    :src="require('@/assets/images/google.svg')"
                    alt="appstore"
                  ></v-img>
                </a>
                <a href="#" class="app-link">
                  <v-img
                    :src="require('@/assets/images/appstore.svg')"
                    alt="appstore"
                  ></v-img>
                </a>
                <a href="#" class="app-link">
                  <v-img
                    :src="require('@/assets/images/unnamed.svg')"
                    alt="appstore"
                  ></v-img>
                </a>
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
                  TPLUS <i class="fas fa-copyright"></i>
                  {{ new Date().getFullYear() }}
                </h4>
              </div>
              <div class="policy">
                <router-link to="#">
                  <span>ກ່ຽວກັບພວກເຮົາ</span>
                </router-link>
                <router-link to="#">
                  <span>ນະໂຍບາຍຄວາມເປັນສ່ວນໂຕ</span>
                </router-link>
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
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.footer-container {
  width: 100%;
  background-image: url('~/assets/images/footer.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;

  .footer-content {
    width: 100%;
    padding: 2rem 3rem;

    .slogan {
      margin: 0.5rem 0;
      font-size: 1rem;
    }

    .follow-us {
      width: 100%;

      .follow {
        background-color: $primary-color;
        margin-right: 0.5rem;
        color: $black-color;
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
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-content: center;
        padding: 0.5rem 0;

        .app-link {
          width: 100px;
          margin: 0.5rem 0;
          overflow: hidden;
          object-fit: cover;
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
          border: 0.5px solid $primary-light;
          background-color: $primary-light;
        }

        .content {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .copy-right {
            text-align: center;
            padding: 0.5rem 0;

            h4,i {
              font-size: 1rem;
            }
          }
          .policy {
            span {
              font-size: 0.8rem;
              color: $black-color;
              margin: 0 1rem;
              
              &:hover{
                color: $black-color;  
              }
            }
          }
        }
      }
    }
  }
}
</style>