import React, { Component, FormEvent, ChangeEvent } from "react";

interface State {
  email: string;
  password: string;
  message: string;
}

export default class Exercise08 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
    } as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { email, password } = this.state;

    // Reset thông báo
    this.setState({ message: "" });

    // Validate không để trống
    if (!email || !password) {
      this.setState({ message: "Email và Mật khẩu không được để trống" });
      return;
    }

    // Lấy danh sách users từ localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Kiểm tra thông tin đăng nhập
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      this.setState({ message: "Đăng nhập thành công" });
    } else {
      this.setState({ message: "Đăng nhập thất bại" });
    }
  };

  render() {
    const { email, password, message } = this.state;

    return (
      <div style={{ maxWidth: "400px", margin: "20px auto", textAlign: "center" }}>
        <h2>Đăng nhập tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
          />
          <br />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit" style={{ marginTop: "10px" }}>
            Đăng nhập
          </button>
        </form>

        {message && <p>{message}</p>}
      </div>
    );
  }
}
