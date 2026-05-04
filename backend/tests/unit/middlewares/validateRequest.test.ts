// @ts-nocheck
import { expect } from "chai";
import sinon from "sinon";
import { validateOrderRequest } from "../../../src/middlewares/validateRequest";

describe("Middlewares", () => {
  let sandbox: sinon.SinonSandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
  });

  afterEach(() => {
    sandbox.restore();
  });

  describe("validateOrderRequest", () => {
    let req, res, next, resJsonSpy, resStatusStub;

    beforeEach(() => {
      req = {
        method: "POST",
        body: {},
      };

      resJsonSpy = sandbox.spy();
      resStatusStub = sandbox.stub();

      res = {
        json: resJsonSpy,
        status: resStatusStub,
      };

      resStatusStub.returns(res);

      next = sandbox.spy();
    });

    it("should return 400 if items are missing", () => {
      req.body = {
        customer: { name: "Jane", email: "test@test.com" },
      };

      validateOrderRequest(req, res, next);

      expect(resStatusStub.calledOnceWith(400)).to.be.true;
      expect(
        resJsonSpy.calledOnceWith({
          status: "REJECTED",
          reason: "ITEMS_REQUIRED",
        }),
      ).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it("should return 400 if items array is empty", () => {
      req.body = {
        items: [],
        customer: { name: "Jane", email: "test@test.com" },
      };

      validateOrderRequest(req, res, next);

      expect(resStatusStub.calledOnceWith(400)).to.be.true;
      expect(
        resJsonSpy.calledOnceWith({
          status: "REJECTED",
          reason: "ITEMS_REQUIRED",
        }),
      ).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it("should return 400 if item quantity is invalid", () => {
      req.body = {
        items: [{ id: "item_1", quantity: 0 }],
        customer: { name: "Jane", email: "test@test.com" },
      };

      validateOrderRequest(req, res, next);

      expect(resStatusStub.calledOnceWith(400)).to.be.true;
      expect(
        resJsonSpy.calledOnceWith({
          status: "REJECTED",
          reason: "INVALID_QUANTITY",
        }),
      ).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it("should return 400 if customer is invalid", () => {
      req.body = {
        items: [{ id: "item_1", quantity: 1 }],
        customer: { name: "", email: "" },
      };

      validateOrderRequest(req, res, next);

      expect(resStatusStub.calledOnceWith(400)).to.be.true;
      expect(
        resJsonSpy.calledOnceWith({
          status: "REJECTED",
          reason: "INVALID_CUSTOMER",
        }),
      ).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it("should call next() if request is valid", () => {
      req.body = {
        items: [{ id: "item_1", quantity: 2 }],
        customer: { name: "Jane", email: "test@test.com" },
      };

      validateOrderRequest(req, res, next);

      expect(next.calledOnce).to.be.true;
      expect(resStatusStub.notCalled).to.be.true;
      expect(resJsonSpy.notCalled).to.be.true;
    });
  });
});
