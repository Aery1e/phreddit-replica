const request = require("supertest");
const app = require("./server");

describe("API availability", () => {
  test("the root endpoint responds without a running database", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.text).toContain("Phreddit API");
  });
});
