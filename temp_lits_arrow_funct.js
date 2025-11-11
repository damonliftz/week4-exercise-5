const heroDescription = `
  Meet our hero:
  Name: Captain America
  Power: Super Strength, flight, Super speed
  Motto: "Hope"
`;
console.log(heroDescription);

const generateSimpleSection = (heading, text) => {
  return `
    <section>
      <h1> Hello </h1>
      <p> whats goooood </p>
    </section>
  `;
};

const html = generateSimpleSection("Welcome to My Site", "This is a clean, simple section.");
console.log(html);

