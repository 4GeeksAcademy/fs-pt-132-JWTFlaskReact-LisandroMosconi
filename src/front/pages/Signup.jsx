import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Signup = () => {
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
			const resp = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/signup`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(form)
			});

			const data = await resp.json();

			if (!resp.ok) {
				alert(data.msg || "Error creating user");
				return;
			}

			navigate("/login");

		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="container mt-5">
			<h1>Sign up</h1>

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

				<button className="btn btn-primary w-100" type="submit">
					Create account
				</button>
			</form>

			<Link to="/login" className="d-block mt-3">
				Already have an account? Login
			</Link>
		</div>
	);
};