import { PEPPERONI_POSITIONS } from "../data/ingredients";

function Pepperoni() {
  return (
    <>
      {PEPPERONI_POSITIONS.map((position, index) => (
        <section
          key={`pep-${position}`}
          className={`pep ${position}`}
        >
          {index + 1}
        </section>
      ))}
    </>
  );
}

export default Pepperoni;