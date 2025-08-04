const person = {
  name: "Anjaly",
  greet: () => {
    console.log(`Hi, I'm ${this.name}`);
  }
};

person.greet();
