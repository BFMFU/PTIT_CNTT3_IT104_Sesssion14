import React, { Component } from 'react';

type State = {
  userName: string;
};

export default class Exercise01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: 'Nguyen Duy Manh'
    };
  }
  render() {
    return (
      <div>
        <h2>Họ và tên: {this.state.userName}</h2>
      </div>
    );
  }
}