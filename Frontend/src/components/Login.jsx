import { useState } from 'react';

const Login = ({ onLoginSuccess }) => {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:3000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ correo, password })
            });
            const data = await res.json();
            
            if (res.ok) {
                alert(`Bienvenido, ${data.user.nombre_completo}`);
                onLoginSuccess(data.user); // Guardamos al usuario
            } else {
                alert(data.mensaje);
            }
        } catch (error) {
            console.error("Error en el login:", error);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="email" 
                    placeholder="Correo Institucional" 
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    style={{ display: 'block', width: '100%', marginBottom: '10px' }}
                />
                <input 
                    type="password" 
                    placeholder="Contraseña" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ display: 'block', width: '100%', marginBottom: '10px' }}
                />
                <button type="submit">Entrar</button>
            </form>
        </div>
    );
};

export default Login;