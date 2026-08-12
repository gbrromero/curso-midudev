 import './App.css';
 import Mensaje from './Mensaje';
 import Description from './Description';

const App = () => {
  return (
    <div className="App">
      <Mensaje color="red" message="Estamos trabajando"></Mensaje>
      <Mensaje color="blue" message="En un curso"></Mensaje>
      <Mensaje color="yellow" message="De React"></Mensaje>
      <Description></Description>
    </div>
  );
}

export default App;
