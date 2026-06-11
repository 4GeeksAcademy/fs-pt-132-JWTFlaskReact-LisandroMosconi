import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Login = () => {
	const navigate = useNavigate();

	const [form, setForm] = useState({
		email: "",
		password: ""
	});

	const handleChange = (e) => {
		setForm({
			...form,
			[e.target.name]: e.target.value
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			const resp = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(form)
			});

			const data = await resp.json();

			if (!resp.ok) {
				alert(data.msg || "Invalid credentials");
				return;
			}

			sessionStorage.setItem("token", data.access_token);

			navigate("/private");

		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="container mt-5">
			<h1>Login</h1>

			<form onSubmit={handleSubmit}>
				<input
					className="form-control mb-3"
					type="email"
					name="email"
					placeholder="Email"
					value={form.email}
					onChange={handleChange}
				/>

				<input
					className="form-control mb-3"
					type="password"
					name="password"
					placeholder="Password"
					value={form.password}
					onChange={handleChange}
				/>

				<button className="btn btn-success w-100" type="submit">
					Login
				</button>
			</form>

			<Link to="/signup" className="d-block mt-3">
				Don't have an account? Sign up
			</Link>
		</div>
	);
};