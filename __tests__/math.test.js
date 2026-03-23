const { sum, divide } = require("../src/math");

describe("Math functions", () => {
    test("sum: deve somar dois números", () => {
        // Arrange
        const a = 10;
        const b = -3;

        // Act
        const result = sum(a, b);

        // Assert
        expect(result).toBe(7);
    });

    //divisao 01
    test("divide: deve dividir dois números", () => {
        // Arrange
        const a = 30;
        const b = 6;

        // Act
        const result = divide(a, b);

        // Assert
        expect(result).toBe(5);
    })

    //divisao 02
    test("divide: deve dividir dois números", () => {
        // Arrange
        const a = 7;
        const b = 0;

        // Act
        const result = divide(a, b);

        // Assert
        expect(result).toBe("DIVIDE_BY_ZERO");
    })

    //varios expected
    describe("varios expected juntos", () =>{
        test("Matcher", () => {
            expect({ok: true}).toEqual({ok: true});
            expect([1, 2, 3]).toContain(4);
            expect("email@dominio.com").toMatch(/@/);
        });
    });

});