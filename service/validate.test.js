
const {validateCardNumber, validateDate1, validateDate2, validatePhoneNumber, validateNumber, validateDate3} = require('./validate');
const {describe, test, expect} = require('@jest/globals')

describe('validateCardNumber', () => {
    test('Credit card number: valid cases', () => {
        expect(validateCardNumber('12345678')).toBe(true);
        expect(validateCardNumber('1234567890')).toBe(true);
        expect(validateCardNumber('1234567812345678')).toBe(true);
        expect(validateCardNumber('1234567812345678')).toBe(true);
        expect(validateCardNumber('09426894282439')).toBe(true);
    });
    test('Credit card number: invalid cases', () => {
        expect(validateCardNumber('1234567')).toBe(false);
        expect(validateCardNumber('1234-5678')).toBe(false);
        expect(validateCardNumber('akjhfclkff')).toBe(false);
        expect(validateCardNumber('12390123905490139501395013593190')).toBe(false);
        expect(validateCardNumber('48627398r576xo')).toBe(false);
        expect(validateCardNumber('0987654321#$%')).toBe(false);
    });
});
describe('validateDate1', () => {
    test('Date (Format: DD.MM.YYYY): valid cases', () => {
        expect(validateDate1('01.01.2000')).toBe(true);
        expect(validateDate1('23.01.1991')).toBe(true);
        expect(validateDate1('29.02.1972')).toBe(true);
        expect(validateDate1('31.08.6052')).toBe(true);
        expect(validateDate1('01.01.0001')).toBe(true);
    });
    test('Date (Format: DD.MM.YYYY): invalid cases', () => {
        expect(validateDate1('00.00.2000')).toBe(false);
        expect(validateDate1('adg;a;d')).toBe(false);
        expect(validateDate1('022.01.2015')).toBe(false);
        expect(validateDate1('31/05/2021')).toBe(false);
        expect(validateDate1('')).toBe(false);
        expect(validateDate1('02.05.1999 ')).toBe(false);
    })
});
describe('validateDate2', () => {
    test('Date (Format: YYYY-MM-DD): valid cases', () => {
        expect(validateDate2('1950-12-29')).toBe(true);
        expect(validateDate2('1950-12-29')).toBe(true);
        expect(validateDate2('2087-06-05')).toBe(true);
        expect(validateDate2('2000-11-01')).toBe(true);
        expect(validateDate2('0000-01-01')).toBe(true);
    });
    test('Date (Format: YYYY-MM-DD): invalid cases', () => {
        expect(validateDate2('1950-12-32')).toBe(false);
        expect(validateDate2('1950-13-29')).toBe(false);
        expect(validateDate2('1941/11/11')).toBe(false);
        expect(validateDate2('2087-07-0')).toBe(false);
        expect(validateDate2('asc')).toBe(false);
        expect(validateDate2('0000-00-00')).toBe(false);
        expect(validateDate2('1950-12-29 ')).toBe(false);
    });
});
describe('validatePhoneNumber', () => {
    test('Phone Number: valid cases', () => {
        expect(validatePhoneNumber('+99(99)9999-9999')).toBe(true);
        expect(validatePhoneNumber('+12(25)6135-5682')).toBe(true);
        expect(validatePhoneNumber('+00(29)4804-1937')).toBe(true);
        expect(validatePhoneNumber('+24(21)7739-6844')).toBe(true);
    });
    test('Phone Number: invalid cases', () => {
        expect(validatePhoneNumber('+99(99)9999-999')).toBe(false);
        expect(validatePhoneNumber('+12(25)6135-568')).toBe(false);
        expect(validatePhoneNumber('+00(29)04-1937')).toBe(false);
        expect(validatePhoneNumber('+24(21)7739-684')).toBe(false);
        expect(validatePhoneNumber('+99(99)9999-9999 ')).toBe(false);
        expect(validatePhoneNumber('99(99)9999-9999')).toBe(false);
        expect(validatePhoneNumber('')).toBe(false);
    })
});
describe('validateNumber', () => {
    test('Number <= 255 (positive): valid cases', () => {
        expect(validateNumber('1')).toBe(true);
        expect(validateNumber('42')).toBe(true);
        expect(validateNumber('135')).toBe(true);
        expect(validateNumber('156')).toBe(true);
        expect(validateNumber('250')).toBe(true);
        expect(validateNumber('255')).toBe(true);


    })
    test('Number <= 255 (positive): invalid cases', () => {
        expect(validateNumber('0')).toBe(false);
        expect(validateNumber('001')).toBe(false);
        expect(validateNumber('-255')).toBe(false);
        expect(validateNumber('256')).toBe(false);
        expect(validateNumber('026')).toBe(false);
        expect(validateNumber('2155')).toBe(false);
        expect(validateNumber('asdf')).toBe(false);
        expect(validateNumber('')).toBe(false);
        expect(validateNumber('665')).toBe(false);
    })
})

