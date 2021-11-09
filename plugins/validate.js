 const simpleValid = (value) =>{
     return  v => !!v || `${value}`
 }


 export default ({ app }, inject) => {
    inject('validator', {
       simpleValid,
      
    });
 }