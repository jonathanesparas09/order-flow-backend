// @ts-nocheck
import { expect } from "chai";
import sinon from "sinon";
import { processOrder } from "../../../src/services/orderService";

import config from "config";

const PRICES = config.get<Record<string, number>>("prices");
const MAX_TOTAL = config.get<number>("maxTotal");

describe("Services", () => {
  let sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
  });

  afterEach(() => {
    sandbox.restore();
  });

  describe("processOrder", () => {
    it("should return CONFIRMED with correct total", () => {
      const result = processOrder({
        items: [{ id: "item_1", quantity: 2 }],
        customer: { name: "John", email: "john@test.com" },
      });

      expect(result.status).to.equal("CONFIRMED");
      expect(result.total).to.equal(PRICES["item_1"] * 2);
      expect(result.orderId).to.match(/^ord_/);
    });

    it("should REJECT when item quantity exceeds threshold (10)", () => {
      const result = processOrder({
        items: [{ id: "item_2", quantity: 11 }],
        customer: { name: "John", email: "john@test.com" },
      });

      expect(result.status).to.equal("REJECTED");
      expect(result.reason).to.equal("ORDER_TOTAL_TOO_HIGH");
    });

    it("should CONFIRM when quantity is exactly threshold", () => {
      const result = processOrder({
        items: [{ id: "item_2", quantity: MAX_TOTAL }],
        customer: { name: "John", email: "john@test.com" },
      });

      expect(result.status).to.equal("CONFIRMED");
    });

    it("should REJECT if item not found", () => {
      const result = processOrder({
        items: [{ id: "unknown", quantity: 5 }],
        customer: { name: "John", email: "john@test.com" },
      });

      expect(result.status).to.equal("REJECTED");
      expect(result.reason).to.equal("UNKNOWN_ITEMS");
    });

    it("should calculate multiple items correctly", () => {
      const result = processOrder({
        items: [
          { id: "item_1", quantity: 1 },
          { id: "item_2", quantity: 1 },
        ],
        customer: { name: "John", email: "john@test.com" },
      });

      expect(result.status).to.equal("CONFIRMED");
      expect(result.total).to.equal(
        PRICES["item_1"] * 1 + PRICES["item_2"] * 1,
      );
    });

    it("should generate predictable orderId", () => {
      sandbox.stub(Date, "now").returns(123456);

      const result = processOrder({
        items: [{ id: "item_1", quantity: 1 }],
        customer: { name: "John", email: "john@test.com" },
      });

      expect(result.orderId).to.equal("ord_123456");
    });
  });
});
