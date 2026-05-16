import { useState } from "react";
import Header from "./components/Header";
import Controls from "./components/Controls";
import Price from "./components/Price";
import Pizza from "./components/Pizza";
import Footer from "./components/Footer";

function App() {
  const [pepperoni, setPeperoni] = useState(true);
  const [mushrooms, setMushrooms] = useState(true);
  const [greenPeppers, setGreenPeppers] = useState(true);
  const [whiteSauce, setWhiteSauce] = useState(true);
  const [glutenFreeCrust, setGlutenFreeCrust] = useState(true);

  return (
    <>
      <Header />

      <Controls
        pepperoni={pepperoni}
        mushrooms={mushrooms}
        greenPeppers={greenPeppers}
        whiteSauce={whiteSauce}
        glutenFreeCrust={glutenFreeCrust}
        onTogglePepperoni={() => {
          setPeperoni(!pepperoni);
        }}
        onToggleMushrooms={() => {
          setMushrooms(!mushrooms);
        }}
        onToggleGreenPeppers={() => {
          setGreenPeppers(!greenPeppers);
        }}
        onToggleWhiteSauce={() => {
          setWhiteSauce(!whiteSauce);
        }}
        onToggleGlutenFree={() => {
          setGlutenFreeCrust(!glutenFreeCrust);
        }}
      />
      <Price
        pepperoni={pepperoni}
        mushrooms={mushrooms}
        greenPeppers={greenPeppers}
        whiteSauce={whiteSauce}
        glutenFreeCrust={glutenFreeCrust}
      />
      <Pizza
        pepperoni={pepperoni}
        mushrooms={mushrooms}
        greenPeppers={greenPeppers}
        whiteSauce={whiteSauce}
        glutenFreeCrust={glutenFreeCrust}
      />
      <p id="crumbs">&there4;</p>
      <Footer />
    </>
  );
}

export default App;
