import { Component } from "react";

class Login extends Component {
    constructor() {
        super();
        this.state = {
            user: null,
            submittedData: null
        }
    }

    handleChange = (e) => {
        this.setState({ user: { ...this.state.user, [e.target.name]: e.target.value } })
    }

    handleSubmit = (e) => {
        e.preventDefault()
        this.setState({ submittedData: this.state.user })
    }
    render() {

        return (
            <>
                <h1>This is Login Form</h1>
                <form onSubmit={this.handleSubmit}>
                    <label htmlFor="name">Name : </label>
                    <input type="text" placeholder="enter your name..." name="name" id="name" onChange={this.handleChange} /><br />

                    <label htmlFor="password">Password : </label>
                    <input type="password" placeholder="enter your password..." name="password" id="password" onChange={this.handleChange} /><br />

                    <button type="submit">Login</button>
                </form>

                <div>
                    {
                        this.state.submittedData && <div>
                            <h2>Name : {this.state.submittedData.name}</h2>
                            <h2>Password : {this.state.submittedData.password}</h2>
                        </div>
                    }
                </div>
            </>
        )
    }
}

export default Login;