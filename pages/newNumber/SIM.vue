<template>
  <div id="new-number">
    <div class="carousel">
      <Carousel :Banner="ImageList" />
    </div>
    <section class="Search">
      <div class="container">
        <div class="search-card">
          <div class="header">
            <div class="bar"></div>
            <h2>
              <i class="fad fa-print-search"></i>{{ $t('SimCard.title') }}
            </h2>
          </div>
          <div class="content">
            <v-row>
              <v-col cols="12">
                <div class="input">
                  <v-row>
                    <v-col cols="12" sm="12" md="8" lg="8" xl="8">
                      <span class="my-3">{{ $t('SimCard.enterNumber') }}</span>
                      <div class="input-otp">
                        <v-otp-input
                          ref="otpInput"
                          input-classes="otp-input"
                          separator=""
                          :num-inputs="11"
                          :should-auto-focus="false"
                          :is-input-num="true"
                          required
                          type="number"
                          @on-change="handleOnChange"
                          @on-complete="handleOnComplete"
                        />
                      </div>
                    </v-col>
                    <v-col cols="12" sm="12" md="4" xl="4" lg="4">
                       <span class="my-3">{{ $t('SimCard.type') }}</span>
                      <div class="select">
                        <v-select
                          :label="$t('SimCard.type')"
                          outlined
                          dense
                        ></v-select>
                      </div>
                    </v-col>
                  </v-row>
                </div>
                <div class="actions">
                  <div class="buttons">
                    <v-btn class="mx-2" text color="success">
                      {{ $t('SimCard.reset') }}
                    </v-btn>
                    <v-btn color="success">
                      <v-icon>fas fa-search</v-icon>
                    </v-btn>
                  </div>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>
      </div>
    </section>
    <section class="Sim-Card">
      <div class="container">
        <div class="header">
          <div class="bar"></div>
          <div class="title">
            <h2>{{$t('SimCard.simAll')}}</h2>
            <Tab :tabs="$t('SimCard.typeNumber')" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
import Tab from '../../components/Tab.vue'
export default {
  name: 'Newnumber',
  components: {
    Carousel,
    Tab,
  },
  layout: 'public',
  data() {
    return {
      otp: '',
      length: 7,
      ImageList: [
        {
          src: 'News1',
        },
        {
          src: 'News2',
        },
        {
          src: 'News3',
        },
        {
          src: 'News2',
        },
      ],
    }
  },

  mounted() {},
  methods: {
    handleOnComplete(value) {
      console.log('OTP completed: ', value)
    },
    handleOnChange(value) {
      console.log('OTP changed: ', value)
    },
    handleClearInput() {
      this.$refs.otpInput.clearInput()
    },
  },
}
</script>

<style lang="scss" scoped>
.Search {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: $gray-light;
  .container {
    width: 80%;
    background-color: $white;
    border-radius: 0.3rem;
    box-shadow: 10px 10px 20px -9px rgba(0, 0, 0, 0.06);
    padding: 0;

    .header {
      width: 100%;
      .bar {
        background-color: $primary-color;
        height: 10px;
        border-radius: 0.3rem 0.3rem 0 0;
      }
      h2 {
        font-size: 20px;
        font-weight: 500;
        color: $black;
        padding: 1rem;

        i {
          color: $primary-color;
          margin: 0 0.5rem;
        }
      }
    }
    .content {
      width: 100%;
      padding: 0 1.5rem;

      .input {
        margin: 1rem 0;
        display: flex;
        flex-direction: column;

        .input-otp,.select {
          padding: 0.5rem 0;
        }
      }

      .actions {
        width: 100%;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding: 1rem;
      }
    }
  }
}

.Sim-Card {
  width: 100%;
  background-color: $gray-light;
  display: flex;
  justify-content: center;
  align-items: center;

  .container {
    width: 80%;
    background-color: $white;
    border-radius: 0.3rem;
    padding: 0;

    .header {
      width: 100%;
      .bar {
        width: 100%;
        height: 10px;
        border-radius: 0.3rem 0.3rem 0 0;
        background-color: $primary-color;
      }
      .title {
        width: 100%;
        padding: 1rem;

        h2 {
          font-size: 20px;
          font-weight: 500;
          color: $black;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .Search {
    width: 100%;
    .container {
      width: 100%;
      margin: 1rem 0;
    }
  }

  .Sim-Card {
    width: 100%;
    .container {
      width: 100%;
      margin: 1rem 0;
    }
  }
}
</style>