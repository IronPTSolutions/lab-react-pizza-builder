import Button from "./Button";

function Controls({
  pepperoni,
  onTogglePepperoni,
  mushrooms,
  onToggleMushrooms,
  greenPeppers,
  onToggleGreenPeppers,
  whiteSauce,
  onToggleWhiteSauce,
  glutenFreeCrust,
  onToggleGlutenFree,
}) {
  return (
    <div className="panel controls">
      <ul>
        <li>
          <Button
            color="pepperoni"
            isPressed={pepperoni}
            onClick={onTogglePepperoni}
          >
            Pepperoni
          </Button>
        </li>

        <li>
          <Button
            color="mushrooms"
            isPressed={mushrooms}
            onClick={onToggleMushrooms}
          >
            Mushrooms
          </Button>
        </li>
        <li>
          <Button
            color="green-peppers"
            isPressed={greenPeppers}
            onClick={onToggleGreenPeppers}
          >
            Green peppers
          </Button>
        </li>
        <li>
          <Button
            color="sauce"
            isPressed={whiteSauce}
            onClick={onToggleWhiteSauce}
          >
            White sauce
          </Button>
        </li>
        <li>
          <Button
            color="crust"
            isPressed={glutenFreeCrust}
            onClick={onToggleGlutenFree}
          >
            Gluten-free crust
          </Button>
        </li>
      </ul>
    </div>
  );
}

export default Controls;
