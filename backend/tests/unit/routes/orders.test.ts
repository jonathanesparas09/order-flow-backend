// @ts-nocheck
import router from "../../../src/routes/orders";
import { expect } from "chai";

describe("Router", () => {
  describe("POST /orders", () => {
    it("should have post route", () => {
      expect(router).to.exist;
    });
  });
});
