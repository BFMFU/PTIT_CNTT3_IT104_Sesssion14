import React, { Component } from 'react'

type InitialState= {
    fullName:string,
}

export default class Lifecycle extends Component<object, InitialState> {
    constructor(props:object){
        super(props);
        this.state = {
            fullName: "Hồng Vân"
        }

    }
    componentDidMount(): void {
        console.log(`ComponentDidMount được gọi`);
    }
    changeName= ()=>{
        this.setState({fullName:"Minh Huyền"})
    }
    shouldComponentUpdate(nextProps: object, nextState: Readonly<InitialState>, nextContext: any): boolean {
        return true;
    }
    componentDidUpdate(prevProps: object, prevState: Readonly<InitialState>, snapshot?: any): void {
        
    }
    componentWillUnmount(): void {
        
    }
  render() {
    console.log(`Component re-render`);
    
    return (
      <div>
        Vòng đời của 1 class component
        {/* 
            Vòng đời của 1 class component trải qua 3 giai đoạn
            1. mounting (Khởi tạo constructor, state, hiển thị dom ra giao diện)
                + componentDidMount()
            2. updating (khi props hoặc state thay đổi)
            3. unmounting (gỡ bỏ khỏi đom)
        */}
        <p>Họ và tên : {this.state.fullName}</p>
        <button onClick={this.changeName}>changeName</button>
      </div>
    )
  }
}
