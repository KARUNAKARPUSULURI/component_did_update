import { Component } from "react";
import DisplayProduct from "./DisplayProduct";
import Task from "./Task";

class App extends Component {
  constructor() {
    super();
  }

  render() {
    return (
      <>
        {/* <DisplayProduct /> */}
        <Task />
      </>
    )
  }
}

export default App;