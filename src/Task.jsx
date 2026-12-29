import { Component } from "react";

class Task extends Component {

    constructor() {
        super();
        this.state = {
            products: [],
            selectedId: "",
            product: null
        }

    }

    componentDidMount() {
        fetch(`https://fakestoreapi.com/products`)
            .then(res => res.json())
            .then(data => this.setState({ products: data }))
    }

    componentDidUpdate(prevProps, prevState) {
        //write the logic
    }

    render() {

        return (
            <>
                <h1>Search...</h1>

                <div>
                    <select>
                        {/* <option value="select">Select</option> */}
                        {
                            this.state.products && this.state.products.map((value, index) => (
                                <>
                                    <option value={value.title}>{value.title}</option>
                                </>
                            ))
                        }
                    </select>

                </div>
                        //write the logic
                {/* <div>
                    {
                        this.state.product && <h1>{this.state.product.id}</h1>
                    }

                </div> */}
            </>
        )
    }
}

export default Task