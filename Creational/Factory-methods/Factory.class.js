import designer from "./designer.class.js";
import developer from "./developer.class.js";
import tester from "./tester.class.js";

class Factory {
  constructor(name, type) {
    this.name = name;
    switch (type) {
      case "developer":
        return new developer(name);

      case "tester":
        return new tester(name);

      case "designer":
        return new designer(name);
    }
  }
}

const employes = [];

employes.push(new Factory("tarek", "developer"));
employes.push(new Factory("mostafa", "designer"));
employes.push(new Factory("swsan", "tester"));

console.log(employes);
