import assert from "node:assert/strict";
import test from "node:test";
import { appleMapsUrl, googleMapsUrl } from "../src/lib/navigation";

const venue = { name: "Test venue", address: "Test address", latitude: 18.5204, longitude: 73.8567 };

test("creates the prescribed Google Maps URL from exact coordinates", () => {
  assert.equal(googleMapsUrl(venue), "https://www.google.com/maps/search/?api=1&query=18.5204%2C73.8567");
});

test("creates the Apple Maps destination URL from exact coordinates", () => {
  assert.equal(appleMapsUrl(venue), "https://maps.apple.com/?daddr=18.5204,73.8567");
});

test("does not invent navigation links where a venue has no coordinates", () => {
  assert.equal(googleMapsUrl({ name: "TBC", address: "TBC" }), undefined);
  assert.equal(appleMapsUrl({ name: "TBC", address: "TBC" }), undefined);
});
