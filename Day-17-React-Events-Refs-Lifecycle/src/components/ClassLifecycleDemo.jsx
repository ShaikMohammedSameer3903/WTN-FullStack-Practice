import { Component } from 'react';

export default class ClassLifecycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    this.props.onLog('Class: componentDidMount() executed');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      this.props.onLog(`Class: componentDidUpdate() count ${prevState.count} -> ${this.state.count}`);
    }
  }

  componentWillUnmount() {
    this.props.onLog('Class: componentWillUnmount() cleanup executed');
  }

  render() {
    return (
      <div className="subpanel">
        <h3>Class Component Lifecycle</h3>
        <p className="muted">Uses componentDidMount, componentDidUpdate, componentWillUnmount</p>
        <div className="row" style={{ marginTop: '10px' }}>
          <span>Class Count: <strong>{this.state.count}</strong></span>
          <button
            type="button"
            className="primary"
            onClick={() => this.setState((prev) => ({ count: prev.count + 1 }))}
          >
            Increment State
          </button>
        </div>
      </div>
    );
  }
}
