import fs from "fs";
const statusList = ["OPEN", "IN_TRANSIT", "DELIVERED"];
const clients = [
  "Sony",
  "Samsung",
  "DHL",
  "CargoTrans",
  "ShipCo",
  "Logix",
  "Oceanic",
];
const warehouses = ["EWR", "LAX", "JFK", "SFO", "SEA"];
const baseDate = new Date();
const assignments = [];

for (let i = 1; i <= 5; i++) {
  const arrival = new Date(baseDate);
  arrival.setDate(arrival.getDate() - Math.floor(Math.random() * 10));
  const eta = new Date(arrival);
  eta.setHours(eta.getHours() + Math.floor(Math.random() * 48));
  assignments.push({
    id: `asm_${String(i).padStart(3, "0")}`,
    label: `${warehouses[i % warehouses.length]}-581-2505${20 + (i % 10)}-${i}`,
    status: statusList[i % statusList.length],
    clients: clients.slice(i * 2, i * 2 + 2),
    shipment_count: clients.slice(i * 2, i * 2 + 2).length,
  });
}
const result = {
  assignments: assignments,
};
fs.writeFileSync("assignments.json", JSON.stringify(result, null, 2));
console.log("✅ assignment data generated with compatible status objects");
