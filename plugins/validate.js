 const simpleValid = (value) =>{
     return  v => !!v || `${value}`
 }

 const emailValid = (value) =>{
  return v => /^(([^<>()[\]\\.,;:\s@']+(\.[^<>()\\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(v) || `${value}`
 }

 const passwordValid = (value) =>{
  return  v => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(v) || `${value}`
 }

 const maxLength = (value) =>{
    return v => (v && v.length > 8) || `${value}`
 }


 export default ({ app }, inject) => {
    inject('validator', {
       simpleValid,
       emailValid,
       passwordValid,
       maxLength
    });
 }