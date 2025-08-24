import React, { Component } from 'react'
type User= {
    email:string,
    password:string
}
type InitialState= {
    user:User,
}
export default class Form extends Component<object, InitialState> {
    constructor(props:object){
        super(props);
        this.state = {
            user: {
                email:"",
                password:""
            }
        }
    }
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); 
        console.log(`Thông tin user: Email:${this.state.user.email} Pass: ${this.state.user.password} `);
               
    }
    handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        const {name,value}= e.target ;
        this.setState({
            user:{
                ...this.state.user,
                [name]:value
            }
        })    ; 
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h1>Form đăng nhập 2</h1>
            <label htmlFor="">Email</label>
            <input type="text"
            onChange={this.handleChange}
            name="email"
            /> <br />
            <label htmlFor="">Password</label>
            <input type="text"
            onChange={this.handleChange}
            name="password"
            /> <br />
            <button>login</button>
        </form>
      </div>
    )
  }
}
