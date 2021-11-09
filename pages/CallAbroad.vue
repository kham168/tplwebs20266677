<template>
  <div id="Calls-Abroad">
    <section class="call-abroad-container">
      <div class="calls-abroad">
        <div class="title">
          <h2>ບໍລິການໂທໄປຕ່າງປະເທດ</h2>
        </div>
        <div class="content">
          <v-row>
            <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
              <div class="image">
                <v-img
                  :src="require('@/assets/images/Calling.svg')"
                  alt="Call-abroad"
                ></v-img>
              </div>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
              <div class="description">
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-flag"></i>
                  </div>
                  <div class="message">
                    <h3>ກຳປູເຈຍ</h3>
                    <span>ຊື່ປະເທດ</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fab fa-centercode"></i>
                  </div>
                  <div class="message">
                    <h3>855</h3>
                    <span>ລະຫັດປະເທດ</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-map-marked-alt"></i>
                  </div>
                  <div class="message">
                    <h3>3</h3>
                    <span>ເຂດເມືອງ</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-phone-alt"></i>
                  </div>
                  <div class="message">
                    <h3>3990 ກີບ</h3>
                    <span>ຕໍ່ນາທີ</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-sms"></i>
                  </div>
                  <div class="message">
                    <h3>500 ກີບ</h3>
                    <span>ຕໍ່ນາທີ</span>
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>

          <div class="how-to-call-abroad">
            <div class="title">
              <div class="icon">
                <i class="fas fa-phone-alt"></i>
              </div>
              <h2>ວິທີໂທທາງໄກງ່າຍໆ ຈາກເບີ TPlus ດ້ວຍຕົນເອງ</h2>
            </div>
            <div class="container">
              <div class="card-how-to">
                <h4>ກົດເຄື່ອງໝາຍ +</h4>
              </div>
              <div class="card-how-to">
                <h4>ກົດລະຫັດປະເທດ</h4>
              </div>
              <div class="card-how-to">
                <h4>ກົດລະຫັດເມືອງ</h4>
              </div>
              <div class="card-how-to">
                <h4>ໝາຍເລກປາຍທາງ</h4>
              </div>
              <div class="card-how-to">
                <i class="fas fa-phone-alt"></i>
              </div>
            </div>
            <div class="call-example">
                <div class="example-title">
                    <h3>ຕົວຢ່າງ*</h3>
                </div>
                <div class="subtitle">
                    ກໍລະນີໂທໄປທີ່ປະເທດມຽນມາ ທີ່ເບີ 0912345678
                </div>
                <h4>ກົດເຄື່ອງໝາຍ <span>+</span>ຕາມດ້ວຍລະຫັດປະເທດ <span>95</span>ຕາມດ້ວຍເລກໝາຍປາຍທາງ <span>0912345678</span>ແລ້ວກົດໂທອອກ <span><i class="fas fa-phone-alt"></i></span></h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Callabroad',
  layout: 'public',
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.calls-abroad {
  width: 100%;
  padding: 1rem 0;

  .title {
    width: 100%;
    padding: 1rem 0;
    text-align: center;
  }

  .content {
    width: 100%;
    padding: 2rem 0;

    .image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .description {
      padding: 2rem 1rem;
      display: flex;
      flex-direction: row;
      align-items: center;
      flex-wrap: wrap;
      gap: 3rem;
      .listItems {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;
        .icon {
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background-color: $secondary-color;
          display: flex;
          justify-content: center;
          align-items: center;
          i {
            color: $primary-dark;
            font-size: 1.3rem;
          }
        }

        .message {
          h3 {
            font-size: 18px;
            font-weight: 600;
          }
          span {
            font-size: 14px;
          }
        }
      }
    }
  }

  .how-to-call-abroad {
    width: 100%;
    padding: 1rem 0;
    margin: 2rem 0;

    .title {
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      .icon {
        width: 5rem;
        height: 5rem;
        border-radius: 50%;
        background-color: $secondary-color;
        display: flex;
        justify-content: center;
        align-items: center;

        i {
          font-size: 30px;
          color: $primary-dark;
        }
      }
    }
    .container {
      width: 100%;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 2rem;
      padding: 2rem 0;
      .card-how-to {
        padding: 1rem 2rem;
        background-color: $secondary-color;
        border-radius: 30px;
      }
    }
    .call-example{
        width: 100%;
        padding: 1rem 0;
        text-align: left;

        .example-title{
            width: 100%;
            padding: 1rem 0;
        }

        .subtitle{
            width: 100%;
        }

        h4{
            margin: 1rem 0;
            span{
                padding: .3rem 1rem;
                background-color: $secondary-color;
                border-radius: 30px;
            }
        }
    }
  }
}

@media (max-width:768px) {

}
</style>