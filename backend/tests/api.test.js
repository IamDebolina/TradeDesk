const request = require("supertest");
const app = require("../app");

jest.mock("../models/HoldingsModel", () => ({
  HoldingsModel: { find: jest.fn().mockResolvedValue([{ name: "INFY", qty: 1, price: 1555 }]) },
}));
jest.mock("../models/PositionsModels", () => ({
  PositionsModels: { find: jest.fn().mockResolvedValue([{ name: "EVEREADY", qty: 2, price: 312 }]) },
}));
jest.mock("../models/OrdersModels", () => ({
  OrdersModels: Object.assign(
    jest.fn().mockImplementation(function (data) {
      Object.assign(this, data);
      this.save = jest.fn().mockResolvedValue(this);
    }),
    { find: jest.fn().mockResolvedValue([]) }
  ),
}));

describe("Backend API", () => {
  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("GET /allHoldings returns holdings array", async () => {
    const res = await request(app).get("/allHoldings");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].name).toBe("INFY");
  });

  test("GET /allPositions returns positions array", async () => {
    const res = await request(app).get("/allPositions");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /newOrder rejects invalid order", async () => {
    const res = await request(app)
      .post("/newOrder")
      .send({ name: "", qty: -1, price: 0, mode: "HOLD" });
    expect(res.statusCode).toBe(400);
  });

  test("POST /newOrder saves valid order", async () => {
    const res = await request(app)
      .post("/newOrder")
      .send({ name: "TCS", qty: 5, price: 3200, mode: "BUY" });
    expect(res.statusCode).toBe(201);
    expect(res.text).toBe("Order Saved!");
  });
});