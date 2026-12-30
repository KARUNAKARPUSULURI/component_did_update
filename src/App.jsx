import { Component } from "react";
import DisplayProduct from "./DisplayProduct";
import Task from "./Task";
import Registration from "./Registration";
import Login from "./Login";

class App extends Component {
  constructor() {
    super();
  }

  render() {
    return (
      <>
        {/* <DisplayProduct /> */}
        {/* <Task /> */}
        {/* <Registration /> */}
        <Login />
      </>
    )
  }
}

export default App;