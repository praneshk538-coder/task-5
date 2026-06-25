import React, { Component } from "react";

class Student extends Component {
  constructor() {
    super();

    this.state = {
      studentName: "Sudhan",
    };
  }

  changeName = () => {
    this.setState({
      studentName: "Ravi",
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Student Name Update</h1>

        <h2>Name: {this.state.studentName}</h2>

        <button onClick={this.changeName}>
          Change Name
        </button>
      </div>
    );
  }
}

export default Student;