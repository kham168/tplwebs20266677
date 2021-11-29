<template>
  <div id="apply-form">
    <section class="apply-job">
      <div class="form">
        <div class="title">
          <h3>{{$t('Apply.title')}}</h3>
        </div>
        <div class="input">
          <v-form ref="form" lazy-validation v-model="valid">
            <v-text-field
              :label="$t('Apply.form.name')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-text-field>
            <v-text-field
              :label="$t('Apply.form.surname')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-text-field>
            <v-text-field
              :label="$t('Apply.form.phone')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-text-field>
            <v-text-field
             :label="$t('Apply.form.email')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-text-field>
            <v-text-field
              :label="$t('Apply.form.position')"
              v-model="apply.Position"
              outlined
              dense
              required
              readonly
            ></v-text-field>
            <v-file-input
             :label="$t('Apply.form.file')"
              chips
              counter
              multiple
              show-size
              small-chips
              outlined
              dense
              required
              v-model="apply.files"
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-file-input>
          </v-form>
          <div class="action">
              <v-btn @click="reset" color="success" text class="mx-2">{{$t('Apply.form.cancel')}}</v-btn>
              <v-btn type="submit" @click="Submit" :disabled="!valid" color="success">{{$t('Apply.form.apply')}}</v-btn>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'TplusNuxtProjectApply',
  //middleware:['auth'],
  layout: 'public',
  data() {
    return {
        valid:true,
        apply:{
            Name:null,
            Surname:null,
            Tel:null,
            Email:null,
            Position:this.$route.params.apply,
            files:[],
        }
    }
  },

  mounted() {},

  methods: {
      Submit(){
          this.$refs.form.validate();
      },
      reset(){
       this.$refs.form.reset();
      }
  },
}
</script>

<style lang="scss" scoped>
.apply-job{
    width: 100%;
    background-color: $gray-light;
    display: flex;
    justify-content: center;
    align-items: center;

    .form{
        width: 80%;
        background-color: $white;
        padding: 2rem;
        border-radius: .3rem;
        box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;

        .title{
            text-align: center;
            h2{
                font-size: 24px;
                font-weight: 500;
                color: $black;
            }
        }

        .input{
            width: 70%;
            padding: 2rem 0;

            .action{
                text-align: right;
            }
        }
    }
}
</style>