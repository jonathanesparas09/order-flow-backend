// @ts-nocheck
import { expect } from "chai";
import sinon from "sinon";
import * as chai from "chai";
import { mock } from "cjs-mock";
import { OrderResponse } from "../../../src/models/types";

describe("Controllers", () => {
  let sandbox, req, res, resJsonSpy, resStatusStub;
  let _controller;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    resJsonSpy = sandbox.spy();
    resStatusStub = sandbox.stub();
  });

  afterEach(() => {
    sandbox.restore();
  });

  describe("POST /orders", () => {
    let orderServiceStub: sinon.SinonStub;
    let responseMock: OrderResponse;

    beforeEach(() => {
      res = { json: resJsonSpy, status: resStatusStub };
      resStatusStub.returns(res);

      responseMock = {
        orderId: "order_123",
        status: "CONFIRMED",
        total: 100,
      };

      orderServiceStub = sandbox.stub().returns(responseMock);

      _controller = mock(`${process.cwd()}/src/controllers/orders`, {
        "../services/orderService": { processOrder: orderServiceStub },
      });
    });

    it("should return CONFIRMED order response", async () => {
      req = {
        body: {
          items: [{ id: "item_1", quantity: 2 }],
          customer: { name: "Jane", email: "jane@test.com" },
        },
      };

      _controller.createOrder(req, res);

      expect(orderServiceStub.calledOnce).to.be.true;
      expect(orderServiceStub.firstCall.args[0]).to.deep.equal(req.body);
      expect(resJsonSpy.calledOnce).to.be.true;
      expect(resJsonSpy.firstCall.args[0]).to.deep.equal(responseMock);
    });

    it("should return REJECTED order response", async () => {
      req = {
        body: {
          items: [{ id: "item_1", quantity: 10000000 }],
          customer: { name: "Jane", email: "jane@test.com" },
        },
      };

      responseMock = {
        orderId: "order_123",
        status: "REJECTED",
        reason: "ORDER_TOTAL_TOO_HIGH",
      };
      orderServiceStub.returns(responseMock);

      _controller.createOrder(req, res);

      expect(orderServiceStub.calledOnce).to.be.true;
      expect(orderServiceStub.firstCall.args[0]).to.deep.equal(req.body);
      expect(resJsonSpy.calledOnce).to.be.true;
      expect(resJsonSpy.firstCall.args[0]).to.deep.equal(responseMock);
    });
  });
});
