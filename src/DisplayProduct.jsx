import { Component } from "react";

class DisplayProduct extends Component {
    constructor() {
        super();
        this.state = {
            count: 1,
            data: null
        }
    }

    handlePrev = () => {
        this.setState({ count: this.state.count - 1 })
    }

    handleReset = () => {
        this.setState({ count: 1 })
    }

    handleNext = () => {
        this.setState({ count: this.state.count + 1 })
    }

    componentDidMount() {
        fetch(`https://fakestoreapi.com/products/${this.state.count}`)
            .then(res => res.json())
            .then(data => this.setState({ data: data }))
    }

    componentDidUpdate(prevProps, prevState) {
        if (this.state.count != prevState.count) {
            fetch(`https://fakestoreapi.com/products/${this.state.count}`)
                .then(res => res.json())
                .then(data => this.setState({ data: data }))
        }
    }

    render() {
        return (
            <>
                <h1>This is Product -- {this.state.count} </h1>
                <div>
                    <h3>{this.state.data && this.state.data.title}</h3>
                </div>
                <div>
                    <button onClick={this.handlePrev}>Prev</button>
                    <button onClick={this.handleReset}>Reset</button>
                    <button onClick={this.handleNext}>Next</button>

                </div>
            </>
        )
    }
}

export default DisplayProduct;