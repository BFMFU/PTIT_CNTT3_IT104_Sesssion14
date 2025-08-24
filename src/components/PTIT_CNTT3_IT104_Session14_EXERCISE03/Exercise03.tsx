import React, { Component } from 'react'
type InitialState={
    company:string
}

export default class Exercise03 extends Component<object,InitialState> {
    constructor(props:object){
        super(props);
        this.state= {
            company:"Rikkei Academy"
        }
    }
    handleChangeState= ()=>{
        if(this.state.company!=="RikkeiSoft"){
            this.setState({company:"RikkeiSoft"});
        } else {
            this.setState({company:"Rikkei Academy"})
        }
    }
  render() {
    return (
      <div>
        <h1>Company: {this.state.company}</h1>
        <br />
        <button onClick={this.handleChangeState}>Change State</button>
      </div>
    )
  }
}
