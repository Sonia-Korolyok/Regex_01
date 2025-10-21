const validateCardNumber = text => {
    const pattern = /^\d{8,16}$/;
    return pattern.test(text);
}
const validateDate1 = text => {
    const pattern = /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d\d\d\d$/;
    return pattern.test(text);
}

const validateDate2 = text => {
    const pattern = /^\d\d\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
    return pattern.test(text);
}

const validatePhoneNumber = text => {
    const pattern = /^\+\d\d\(\d\d\)\d\d\d\d-\d\d\d\d$/;
    return pattern.test(text);
}

const validateNumber = text => {
    const pattern = /^([1-9]|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])$/;
    return pattern.test(text);
}

module.exports = {validateCardNumber, validateDate1, validateDate2, validatePhoneNumber, validateNumber};