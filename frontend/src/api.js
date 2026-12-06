// Thin wrapper around the Node/Express API.
// In dev, Vite proxies /api/* to http://localhost:4000 (see vite.config.js).
const BASE = "/api";

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  getPets: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/pets${qs ? `?${qs}` : ""}`);
  },
  getPet: (id) => request(`/pets/${id}`),
  createPet: (data) =>
    request(`/pets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }),
  deletePet: (id) =>
    request(`/pets/${id}`, {
      method: "DELETE"
    }),
  getShelters: () => request(`/shelters`),
  getShelter: (id) => request(`/shelters/${id}`),
  getApplications: () => request(`/applications`),
  createApplication: (data) =>
    request(`/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
};
