import { useContext } from "react";
import { AuthContext } from "../../Auth Provider/AuthProvider";
import { Navigate } from "react-router-dom";
import PropTypes from 'prop-types';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="loading loading-bars loading-lg text-cyan-400"></span>
            </div>
        );
    }

    if (user) {
        return children;
    }

    return <Navigate to='/sign_in' replace />;
};

export default PrivateRoute;

PrivateRoute.propTypes = {
    children: PropTypes.node,
};
