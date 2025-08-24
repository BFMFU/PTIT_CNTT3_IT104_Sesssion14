import React, { Component } from 'react'
type InitialState={
    slogan:string
}

export default class Exercise04 extends Component<object,InitialState> {
    constructor(props:object){
        super(props);
        this.state= {
            slogan:"Học code để đi làm"
        }
    }
    handleChangeState= ()=>{
        this.setState({slogan:"Học code sẽ thành công. Cố lên !!!"});
    }
    shouldComponentUpdate(nextProps: object, nextState: Readonly<InitialState>, nextContext: any): boolean {
        return false;
    }
  render() {    
    return (
      <div>
        <h1>Slogan: {this.state.slogan}</h1>
        <br />
        <button onClick={this.handleChangeState}>Change State</button>
      </div>
    )
  }
}
