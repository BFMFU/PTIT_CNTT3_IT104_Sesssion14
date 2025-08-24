import React, { Component } from "react";

interface Task {
  id: number;
  title: string;
}

interface State {
  tasks: Task[];
  newTask: string;
  isModalOpen: boolean;
  taskToDelete: number | null;
  error: string;
}

export default class Exercise09 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
      newTask: "",
      isModalOpen: false,
      taskToDelete: null,
      error: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ newTask: e.target.value });
  };

  handleAddTask = () => {
    const { newTask, tasks } = this.state;

    if (!newTask.trim()) {
      this.setState({ error: "Vui lòng nhập tên công việc" });
      return;
    }

    const newTaskItem: Task = {
      id: Date.now(),
      title: newTask.trim(),
    };

    const updatedTasks = [...tasks, newTaskItem];
    this.setState({ tasks: updatedTasks, newTask: "", error: "" });
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  handleOpenModal = (id: number) => {
    this.setState({ isModalOpen: true, taskToDelete: id });
  };

  handleCloseModal = () => {
    this.setState({ isModalOpen: false, taskToDelete: null });
  };

  handleDeleteTask = () => {
    const { tasks, taskToDelete } = this.state;
    if (taskToDelete !== null) {
      const updatedTasks = tasks.filter((task) => task.id !== taskToDelete);
      this.setState({ tasks: updatedTasks, isModalOpen: false, taskToDelete: null });
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    }
  };

  render() {
    const { tasks, newTask, isModalOpen, error } = this.state;

    return (
      <div style={{ maxWidth: "500px", margin: "20px auto" }}>
        <h2>Danh sách công việc</h2>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Nhập công việc..."
            value={newTask}
            onChange={this.handleChange}
          />
          <button onClick={this.handleAddTask}>Thêm</button>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task) => (
            <li key={task.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span>{task.title}</span>
              <button onClick={() => this.handleOpenModal(task.id)} style={{ color: "red" }}>
                Xóa
              </button>
            </li>
          ))}
        </ul>

        {/* Modal xác nhận */}
        {isModalOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
              <p>Bạn có chắc muốn xóa công việc này?</p>
              <button onClick={this.handleDeleteTask} style={{ marginRight: "10px" }}>
                Đồng ý
              </button>
              <button onClick={this.handleCloseModal}>Hủy</button>
            </div>
          </div>
        )}
      </div>
    );
  }
}

