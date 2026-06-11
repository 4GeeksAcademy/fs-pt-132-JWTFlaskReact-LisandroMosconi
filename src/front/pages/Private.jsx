import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
	const navigate = useNavigate();
	const [user, setUser] = useState(null);

	useEffect(() => {
		const token = sessionStorage.getItem("token");

		if (!token) {
			navigate("/login");
			return;
		}

		const validateToken = async () => {
			try {
				const resp = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/private`, {
					method: "GET",
					headers: {
						Authorization: `Bearer ${token}`
					}
				});

				const data = await resp.json();

				if (!resp.ok) {
					sessionStorage.removeItem("token");
					navigate("/login");
					return;
				}

				setUser(data.user);

			} catch (error) {
				console.log(error);
				sessionStorage.removeItem("token");
				navigate("/login");
			}
		};

		validateToken();
	}, []);

	return (
		<div className="container mt-5">
			<h1>Private area</h1>

			{user ? (
				<div className="alert alert-success">
					<p>Welcome, {user.email}</p>
					<p>This page is protected by JWT.</p>
				</div>
			) : (
				<p>Loading...</p>
			)}
		</div>
	);
};