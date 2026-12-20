import { Component } from 'react';
import PropTypes from 'prop-types';

/** Contains a failing widget so the rest of the page keeps working. */
class ErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error) {
        console.error(`${this.props.name} failed:`, error);
    }

    render() {
        if (!this.state.failed) return this.props.children;
        return (
            <section className="card p-6 text-center">
                <p className="text-slate-300">{this.props.name} could not be shown.</p>
                <button type="button" className="btn btn-ghost mt-4" onClick={() => this.setState({ failed: false })}>
                    Try again
                </button>
            </section>
        );
    }
}

ErrorBoundary.propTypes = { name: PropTypes.string.isRequired, children: PropTypes.node };

export default ErrorBoundary;
