<template>
  <div id="new-number">
    <section class="number-container">
      <div class="image">
        <v-img
          :src="require('@/assets/images/newNumber-banner.jpg')"
          alt="newNumber-banner"
        ></v-img>
      </div>
      <div class="container">
        <div class="content">
          <div class="title">
            <h3>ຄົ້ນຫາເບີໃໝ່ທີ່ທ່ານຕ້ອງການ</h3>
          </div>
          <div class="actions">
            <v-row>
              <v-col cols="12" xs="12" sm="12" md="3" xl="3" lg="3">
                <v-select
                  :items="items"
                  v-model="value"
                  label="ປະເພດເບີ"
                  required
                  outlined
                  dense
                ></v-select>
              </v-col>
              <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
                <v-select
                  :items="items"
                  v-model="value"
                  label="ລັກສະນະເບີ"
                  required
                  outlined
                  dense
                ></v-select>
              </v-col>
              <v-col cols="12" xs="12" sm="12" md="3" xl="3" lg="3">
                <v-btn color="success">
                  <v-icon class="mx-1">fas fa-search</v-icon>
                  ຄົ້ນຫາ
                </v-btn>
              </v-col>
            </v-row>
          </div>
          <div class="number-container">
            <div class="toolbar">
              <h3>ເບີໂທທັງໝົດ</h3>
              <v-btn color="success">
                <v-icon class="mx-1"> fas fa-redo-alt</v-icon>
                ເລີ່ມຕົ້ນຄົ້ນຫາໃໝ່
              </v-btn>
            </div>
            <div class="divider"></div>
            <div class="card-result"></div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Newnumber',
  layout: 'public',
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.image {
  width: 100%;
  height: 360px;
  overflow: hidden;
  object-fit: contain;
  border-radius: 0.3rem;
}
.container{
.content {
  width: 100%;
  padding: 1rem 0;
  
  .title{
      width: 100%;
      text-align: left;
      padding: 1rem 0;
  }
  .actions{
      width: 80%;
      padding: 1rem 0;
  }

  .number-container{
      width: 100%;
      padding: 1rem 0;

      .toolbar{
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
      }

      .divider{
          width: 100%;
          height: 1px;
          background-color:$gray-light;
          margin: .5rem 0;
      }
  }
}
}
</style>