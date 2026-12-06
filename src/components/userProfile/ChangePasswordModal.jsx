import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import Input from "../Input";

function ChangePasswordModal({ onClose }){
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    function handleCancel(event){
        event.preventDefault(); // quem desmonta o modal é o estado do React
        onClose();
    }

    const passwordsMatch = newPassword === confirmNewPassword;
    const showMismatch = confirmNewPassword.length > 0 && !passwordsMatch;
    const canSubmit =
        currentPassword.trim() !== "" &&
        newPassword.trim() !== "" &&
        confirmNewPassword.trim() !== "" &&
        passwordsMatch;

    async function handleLogout(token){
        try{
            await axios.post("http://localhost:8080/auth/logout", {}, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        }catch(err){
            console.error("Erro ao notificar logout no servidor", err);
        }
        finally{
            localStorage.removeItem("token");
            queryClient.clear();
            navigate("/login");
        }
    }

    async function handleSubmit(event){
        event.preventDefault();
        setApiError("");

        if(!canSubmit) return;

        setLoading(true);
        try{
            const token = localStorage.getItem("token");

            const passwordData = {
                currentPassword,
                newPassword
            };

            await axios.patch("http://localhost:8080/user/change-password", passwordData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Senha alterada com sucesso! Faça login novamente.");

            await handleLogout(token);

        }catch(err){
            const errorMessage = err.response?.data?.message || "Erro ao conectar com o servidor.";
            setApiError(errorMessage);
        }
        finally{
            setLoading(false);
        }
    }

    return(
        <dialog
            ref={dialogRef}
            onCancel={handleCancel}
            aria-labelledby="change-password-title"
            className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none border-0 bg-transparent p-4 open:flex items-center justify-center backdrop:bg-black/70"
        >
            <form
                onSubmit={handleSubmit}
                className="relative z-10 w-full max-w-md bg-[#07101F] rounded-2xl border border-slate-800 p-6 flex flex-col gap-5 shadow-lg"
            >
                <div className="flex items-center justify-between">
                    <h3 id="change-password-title" className="text-white text-lg font-medium">Alterar senha</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {apiError && (
                    <div className="p-3 bg-red-950/30 border border-red-800 text-red-400 text-sm rounded-xl">
                        {apiError}
                    </div>
                )}

                <div className="flex flex-col gap-1">
                    <p className="text-slate-500 text-xs font-semibold">SENHA ATUAL</p>
                    <Input
                        type="password"
                        placeholder="Digite sua senha atual"
                        value={currentPassword}
                        onChange={(event) => setCurrentPassword(event.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <p className="text-slate-500 text-xs font-semibold">NOVA SENHA</p>
                    <Input
                        type="password"
                        placeholder="Digite a nova senha"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <p className="text-slate-500 text-xs font-semibold">REPETIR NOVA SENHA</p>
                    <Input
                        type="password"
                        placeholder="Repita a nova senha"
                        value={confirmNewPassword}
                        onChange={(event) => setConfirmNewPassword(event.target.value)}
                    />
                    {showMismatch && (
                        <p className="text-red-400 text-xs mt-1">As senhas precisam ser iguais.</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={!canSubmit || loading}
                    className="text-xl bg-[#1D4ED8] p-3 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Alterando..." : "Alterar"}
                </button>
            </form>

            <button
                type="button"
                aria-label="Fechar modal"
                tabIndex={-1}
                onClick={onClose}
                className="absolute inset-0 cursor-default"
            />
        </dialog>
    );
}

export default ChangePasswordModal;
