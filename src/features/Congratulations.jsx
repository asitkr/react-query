import { Link, useLocation, useNavigate } from "react-router-dom";

const Congratulations = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const message = location.state?.message || "Operation successful!";

    return (
        <div className="max-w-md mx-auto bg-green-100 p-6 shadow rounded text-center">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
                🎉 Congratulations!
            </h2>

            <p className="mb-6 text-green-600">{message}</p>

            <Link
                onClick={() => navigate(-1)} // 👈 Go back to previous page
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                Go Back
            </Link>
        </div>
    );
}

export default Congratulations;