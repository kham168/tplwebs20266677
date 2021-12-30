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
              v-model="apply.Name"
            ></v-text-field>
            <v-text-field
              :label="$t('Apply.form.surname')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
              v-model="apply.Surname"
            ></v-text-field>
            <v-text-field
              :label="$t('Apply.form.phone')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
              v-model="apply.Tel"
              type="number"
            ></v-text-field>
            <v-text-field
             :label="$t('Apply.form.email')"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require')),$validator.emailValid($t('Validator.email'))]"
              v-model="apply.Email"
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
              accept="image/png, image/jpeg, pdf"
            ></v-file-input>
          </v-form>
          <div class="action">
              <v-btn @click="reset" color="success" text class="mx-2">{{$t('Apply.form.cancel')}}</v-btn>
              <v-btn :loading="btnSending" @click="Submit" :disabled="!valid" color="success">{{$t('Apply.form.apply')}}</v-btn>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import {mapActions} from 'vuex'
export default {
  name: 'TplusNuxtProjectApply',
  middleware:['auth'],
  layout: 'public',
  data() {
    return {
        valid:true,
        btnSending:false,
        apply:{
            PostId:1,
            PositionId:1,
            Name:null,
            Surname:null,
            Tel:null,
            Email:null,
            files:[],
        }
    }
  },

  mounted() {},

  methods: {
      ...mapActions({
      success:'modal/setSuccess',
       warning:'modal/setWarning',
       error:'modal/setError'
    }),
      Submit(){
        console.log(this.apply.files.map(function(element){
            return element
        }));
          this.$refs.form.validate();
          this.ApplyJob();
      },
      reset(){
       this.$refs.form.reset();
      },

    async  ApplyJob(){
       this.btnSending = true;
        await this.$axios.post('jobRecuit',{
          postId:this.apply.PostId,
          positionId:this.apply.PositionId,
          name:this.apply.Name,
          surName:this.apply.Surname,
          email:this.apply.Email,
          phone:this.apply.Tel,
          avatar: this.apply.files.map(function(element){
            return element
          })
        }).then((res)=>{
          console.log(res);
          if(res.status == 200){
            this.success(this.$t('Notific.success'));
            this.reset();
            setTimeout(() => {
              window.location.reload();
            }, 3000);
          }
          this.btnSending = false;
        }).catch((error)=>{
          this.btnSending = false;
          if(error.response.status == 422){
            this.warning(this.$t('Notific.warning'));
          }else{
            this.error(this.$t('Notific.error'));
          }
        })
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