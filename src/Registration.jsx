import { Component } from "react";

class Registration extends Component {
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
                <h1>This is Registration Form</h1>
                <form onSubmit={this.handleSubmit}>
                    <label htmlFor="name">Name : </label>
                    <input type="text" placeholder="enter your name..." name="name" id="name" onChange={this.handleChange} /><br />

                    <label htmlFor="email">Email : </label>
                    <input type="email" placeholder="enter your email..." name="email" id="email" onChange={this.handleChange} /><br />

                    <label htmlFor="phone">Phone Number : </label>
                    <input type="tel" placeholder="enter your phone number..." name="phone" id="phone" onChange={this.handleChange} /><br />

                    <label htmlFor="gender">Gender</label>
                    <select onChange={this.handleChange} name="gender">
                        <option>Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="others">Others</option>
                    </select><br />

                    <label htmlFor="password">Password : </label>
                    <input type="password" placeholder="enter your password..." name="password" id="password" onChange={this.handleChange} /><br />

                    <button type="submit">Register</button>
                </form>

                <div>
                    {
                        this.state.submittedData && <div>
                            <h2>Name : {this.state.submittedData.name}</h2>
                            <h2>Email : {this.state.submittedData.email}</h2>
                            <h2>Phone : {this.state.submittedData.phone}</h2>
                            <h2>Gender : {this.state.submittedData.gender}</h2>
                            <h2>Password : {this.state.submittedData.password}</h2>
                        </div>
                    }
                </div>
            </>
        )
    }
}

export default Registration;