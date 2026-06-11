import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
	const navigate = useNavigate();

	const handleLogout = () => {
		sessionStorage.removeItem("token");
		navigate("/login");
	};

	const token = sessionStorage.getItem("token");

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/" className="navbar-brand">
					JWT Auth
				</Link>

				<div className="d-flex gap-2">
					{token ? (
						<>
							<Link to="/private" className="btn btn-outline-primary">
								Private
							</Link>

							<button className="btn btn-danger" onClick={handleLogout}>
								Logout
							</button>
						</>
					) : (
						<>
							<Link to="/login" className="btn btn-outline-primary">
								Login
							</Link>

							<Link to="/signup" className="btn btn-primary">
								Sign up
							</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};