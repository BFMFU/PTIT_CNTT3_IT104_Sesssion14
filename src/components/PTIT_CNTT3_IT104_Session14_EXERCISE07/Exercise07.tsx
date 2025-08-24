import React, { Component, createRef, ChangeEvent, FormEvent } from "react";

interface State {
  name: string;
  email: string;
  password: string;
  phone: string;
  error: string;
  success: string;
}

export default class Exercise07 extends Component<object, State> {
  private nameInputRef = createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      phone: "",
      error: "",
      success: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
    } as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, password, phone } = this.state;

    this.setState({ error: "", success: "" });

    // Validate rỗng
    if (!name || !email || !password) {
      this.setState({
        error: "Tên sinh viên, Email và Mật khẩu không được để trống",
      });
      return;
    }

    // Lấy danh sách từ localStorage
    const users: State[] = JSON.parse(localStorage.getItem("users") || "[]");

    // Kiểm tra email trùng
    const emailExists = users.some((user) => user.email === email);
    if (emailExists) {
      this.setState({ error: "Email không được phép trùng" });
      return;
    }

    // Lưu dữ liệu
    users.push({ name, email, password, phone, error: "", success: "" });
    localStorage.setItem("users", JSON.stringify(users));

    // Reset + focus
    this.setState({
      name: "",
      email: "",
      password: "",
      phone: "",
      success: "Đăng ký tài khoản thành công",
    });
    this.nameInputRef.current?.focus();
  };

  render() {
    const { name, email, password, phone, error, success } = this.state;

    return (
      <div style={{ maxWidth: "400px", margin: "20px auto", textAlign: "center" }}>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            ref={this.nameInputRef}
            type="text"
            name="name"
            placeholder="Tên sinh viên"
            value={name}
            onChange={this.handleChange}
          />
          <br />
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
          <input
            type="text"
            name="phone"
            placeholder="Số điện thoại"
            value={phone}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit" style={{ marginTop: "10px" }}>
            Đăng ký
          </button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
      </div>
    );
  }
}
