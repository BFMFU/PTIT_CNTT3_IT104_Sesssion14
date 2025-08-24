import React, { Component } from 'react'
type Product={
    productCode:string,
    productName:string,
    price:number,
    quantity:number
}

type InitialState = {
    product: Product
}

export default class Form extends Component<object, InitialState> {
    constructor(props:object){
        super(props);
        this.state= {
            product : {
                productCode: "",
                productName: "",
                price: 0 ,
                quantity:0
            }
        }
    }
    handleChange= (e:React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} = e.target;
        this.setState({
            product: {
                ...this.state.product,
                [name]:value
            }
        })
    }
    handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(`Thông tin sản phẩm`, this.state.product);
    }
  render() {
    return (
      <div className='container'>
        <h1>Thêm mới sản phẩm</h1>
        <form action="" onSubmit={this.handleSubmit}>
            <label htmlFor="">Mã sản phẩm</label>
        <br />
        <input type="text" 
        onChange={this.handleChange}
        name='productCode'/>
        <br />
        <label htmlFor="">Tên sản phẩm</label>
        <br />
        <input type="text" 
        onChange={this.handleChange}
        name='productName'/>
         <br />
        <label htmlFor="">Giá</label>
        <br />
        <input type="text" 
        onChange={this.handleChange}
        name='price'/>
        <br />
        <label htmlFor="">Số lượng</label>
        <br />
        <input type="text" 
        onChange={this.handleChange}
        name='quantity'/>
        <br />
        <button>Đăng ký</button>
        </form>
      </div>
    )
  }
}
