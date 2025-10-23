
let cardNumber = '1234567890123456';
let card_num = /^\d{8,16}$/
let check_num = card_num.test(cardNumber)
console.log("Check num: " + check_num);

let date_birth = '23.01.1991'
let dateOfBirth = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/ // fixed
let dateofbirth = /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d\d\d\d$/
let check_date = dateOfBirth.test(date_birth)
let check_date2 = dateofbirth.test(date_birth);
console.log("Check date: " + check_date);
console.log("Check date of birth: " + check_date2 );

let date_reversed = '1991-01-23'
let dateReversed = /^(19|20)\d{2}.(0[1-9]|1[0-2]).(0[1-9]|[12][0-9]|3[01])$/
let dateReversed2 = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/ // fixed
let check_reversed = dateReversed.test(date_reversed)
let check_reversed2 = dateReversed2.test(date_reversed)
console.log("Check reversed date: " + check_reversed);
console.log("Check reversed date2: " + check_reversed2);

let phone_number = '+11(10)1234-5678';
let phoneNumber = /^\+\d\d\(\d\d\)\d\d\d\d-\d\d\d\d$/;
let phoneNumber2 = /^\+\d{2}\(\d{2}\)\d{4}-\d{4}$/i; // edd
let check_phone_number = phoneNumber.test(phone_number)
console.log("Check phone number: " + check_phone_number);

let number = '225'
let Num = /^([1-9]|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])$/;
let Num2 = /^((1?\d\d)|(2[0-4]\d)|(25[0-5]))$/i; //edd
let chekNumber = Num.test(number);
console.log("Check chek number: " + chekNumber);