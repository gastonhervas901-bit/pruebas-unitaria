const palindromo = require('../utils/palindromo');

test("comprobar si se ejecuta el palindromo de la palabra", () => {

        expect(palindromo("amor")).toBe("roma");


})

const palindromo1 = require('../utils/palindromo');

test("comprobar si se ejecuta el palindromo de la palabra", () => {

        expect(palindromo("mora")).toBe("arom");


})
const palindromo2 = require('../utils/palindromo');

test("comprobar si se ejecuta el palindromo de la palabra", () => {

        expect(palindromo("amor mio")).toBe("oim roma");


})
const palindromo3 = require('../utils/palindromo');

test("comprobar si se ejecuta el palindromo de la palabra", () => {

        expect(palindromo("1234")).toBe("4321");


})