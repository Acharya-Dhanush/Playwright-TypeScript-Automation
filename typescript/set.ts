let input = new Set<any>();
input.add("Dhanush");
input.add(25);
input.add("Kumar");
input.add("Manglore");

console.log(input);


let browesr: any = new Set<any>(["Chrome", "Edge", "Firefox", "Edge"]);
console.log(browesr);
console.log(browesr.has("Chrome"));
browesr.delete("Chrome");
console.log(browesr);


let City: any = new Set<any>(["Manglore", "Belthangady", "Sullia", "Kadaba"]);
console.log(City);
