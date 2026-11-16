import { useNavigate } from "react-router-dom";
import Button from "../Button";
import Input from "../Input";
import { useState } from "react";
import axios from "axios";

function LoginForm(){
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    async function handleSubmit(event){
        event.preventDefault();
        setApiError("");

        if(!email.trim())
            return alert("Preencha o campo e-mail");
        if(!password.trim())
            return alert("Preencha o campo senha");

        setLoading(true);
        try{
            const userData = {
                email,
                password
            };
            const response = await axios.post("http://localhost:8080/auth/login", userData);

            const token = response.data.token;

            if(token){
                localStorage.setItem("token", token);

                axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

                navigate("/user-profile");
            }
            else{
                setApiError("Token não recebido do servidor. Tente fazer login novamente.")
            }

        }catch(err){
            const errorMessage = err.response?.data?.message || "Email ou senha inválidos.";
            setApiError(errorMessage);
        }
        finally{
            setLoading(false);
        }
        
    }

    return(
        <form onSubmit={handleSubmit} className="w-full space-y-5 bg-[#070A12] flex flex-col">

            {apiError && (
                <div className="p-3 bg-red-950/30 border border-red-800 text-red-400 text-sm rounded-xl">
                    {apiError}
                </div>
            )}

            <div className="flex flex-col gap-1">
                <p className="text-slate-500 text-xs font-semibold">E-MAIL</p>
                <Input 
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
            </div>
            <div className="flex flex-col gap-1">
                <p className="text-slate-500 text-xs font-semibold">SENHA</p>
                <Input 
                    type="password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
            </div>
            <div className="flex flex-col gap-6 mt-10">
                <Button type="submit" disabled={loading}>{loading ? "Cadastrando..." : "Entrar"}</Button>
            </div>
        </form>
    );
}

export default LoginForm;