<template>
  <div id="Roaming">
    <div class="hero">
      <div class="content">
        <h1>ບໍລິການ Roaming ນອກປະເທດ</h1>
      </div>
    </div>
    <section class="section-layout">
      <div class="section-header">
        <div class="search-country">
          <v-form>
            <v-row>
                <v-col cols="12" sm="12" md="4" xl="4" lg="4">
                  <label for="Country">ເລືອກປະເທດ</label>
                 <v-combobox outlined small-chips></v-combobox>
                </v-col>
                <v-col cols="12" sm="12" md="4" xl="4" lg="4">
                  <label for="Country">ເລືອກປະເພດເບີ</label>
                 <v-select
                     :items="items"
                     v-model="value"
                     outlined
                 ></v-select>
                </v-col>
                <v-col cols="12" sm="12" md="4" xl="4" lg="4" class="d-flex align-center">
                 <v-btn class="search" large color="success">Search</v-btn>
                </v-col>
            </v-row>
          </v-form>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'TplusNuxtProjectIndex',
  layout: 'public',
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.hero {
  display: block;
  box-sizing: border-box;
  height: 300px;
  background-image: url('@/assets/images/roaming-out.jpg');
  background-position: center;
  background-size: cover;

  .content {
    padding: 100px 0;
    padding-left: 20px;
    text-align: center;
    h1 {
      font-size: 40px;
      color: rgb(68, 65, 65);
    }
  }
}

.section-layout{
      width: 100%;
      .section-header{
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;

          .search-country{
              width: 80%;
          }
      }
  }
</style>
