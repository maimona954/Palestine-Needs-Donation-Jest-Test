const checkPayment = require("./payment");

describe("checkPayment Function Test Suite", () => {

  test("TC-01: Amount exactly 100 should be accepted", () => {
    expect(checkPayment(100)).toEqual({
      success: true,
      message: "Payment accepted"
    });
  });

  test("TC-02: Amount greater than 100 should be accepted", () => {
    expect(checkPayment(150)).toEqual({
      success: true,
      message: "Payment accepted"
    });
  });

  test("TC-03: Amount less than 100 should be rejected", () => {
    expect(checkPayment(50)).toEqual({
      success: false,
      message: "Payment rejected"
    });
  });

  test("TC-04: Amount zero should be invalid", () => {
    expect(checkPayment(0)).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("TC-05: Negative amount should be invalid", () => {
    expect(checkPayment(-10)).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("TC-06: Null amount should be invalid", () => {
    expect(checkPayment(null)).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("TC-07: Undefined amount should be invalid", () => {
    expect(checkPayment(undefined)).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("TC-08: String amount should be invalid", () => {
    expect(checkPayment("100")).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("TC-09: NaN amount should be invalid", () => {
    expect(checkPayment(NaN)).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("TC-10: Decimal amount above 100 should be accepted", () => {
    expect(checkPayment(120.75)).toEqual({
      success: true,
      message: "Payment accepted"
    });
  });

});
