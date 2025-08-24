import React, { Component } from 'react'
type InitialState = {
    gender: string,
}

export default class Exercise06 extends Component<object, InitialState> {
    constructor(props: object) {
        super(props);
        this.state = {
            gender: ""
        }
    }

    handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ gender: e.target.value });
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    }
    

    render() {
        return (
            <div>
                <p>Giới tính: {this.state.gender}</p>
                <form onSubmit={this.handleSubmit}>
                    <input
                        type="radio"
                        name="gender"
                        value="Nam"
                        checked={this.state.gender === "Nam"}
                        onChange={this.handleRadioChange}
                    />
                    <label>Nam</label>
                    <br />
                    <input
                        type="radio"
                        name="gender"
                        value="Nữ"
                        checked={this.state.gender === "Nữ"}
                        onChange={this.handleRadioChange}
                    />
                    <label>Nữ</label>
                    <br />
                    <input
                        type="radio"
                        name="gender"
                        value="Khác"
                        checked={this.state.gender === "Khác"}
                        onChange={this.handleRadioChange}
                    />
                    <label>Khác</label>
                    <br />
                    <button type="submit">Submit</button>
                </form>
            </div>
        )
    }
}