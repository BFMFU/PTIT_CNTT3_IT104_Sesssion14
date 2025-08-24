import React, { Component } from 'react'

export default class Exercise02 extends Component {
    constructor(props:object){
        super(props);
        this.state={
            name:"duymanh"
        }
    }
      componentDidMount(): void {
      console.log(`Component đã được mount`);
      
  }
  render() {
    return (
      <div>
        Xin chào: {this.state.name}
      </div>
    )
  }
}
