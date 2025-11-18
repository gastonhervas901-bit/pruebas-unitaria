const isUpperCase = require('../utils/esmayuscula');

test("comprobar si gaston es mayuscula", () => {

        expect(isUpperCase("gaston")).toBe(false);

}) 
const isUpperCase1 = require('../utils/esmayuscula');

test("comprobar si GASTON es mayuscula", () => {

        expect(isUpperCase("GASTON")).toBe(true);

})
const isUpperCase2 = require('../utils/esmayuscula');

test("comprobar si Gh es mayuscula", () => {

        expect(isUpperCase("Gh")).toBe(false);

})
const isUpperCase3 = require('../utils/esmayuscula');

test("comprobar si GASTON H es mayuscula", () => {

        expect(isUpperCase("GASTON H")).toBe(true);

})