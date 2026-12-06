import { useQueryClient, useQuery } from "@tanstack/react-query";
import FetchUserProfile from "../../hooks/FetchUserProfile";
import Avatar from "../Avatar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AccountCard(){

    const navigate = useNavigate();

    const queryClient = useQueryClient();

    const {data: userData, isLoading, isError} = useQuery({
            queryKey: ['userProfile'],
            queryFn: FetchUserProfile,
    });

    if (isLoading) {
        return (
            <div className="h-full w-full lg:w-80 bg-[#07101F] rounded-2xl border border-slate-800 flex items-center justify-center p-8 text-slate-400">
                A carregar perfil...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="h-full w-full lg:w-80 bg-[#07101F] rounded-2xl border border-slate-800 flex items-center justify-center p-8 text-red-400">
                Erro ao carregar dados.
            </div>
        );
    }

    const initialLetter = userData?.fullName?.charAt(0).toUpperCase() || "?";

    async function handleLogout(){
        try{

            const token = localStorage.getItem("token");

            if(token){

                await axios.post("http://localhost:8080/auth/logout", {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
            }

        }catch(err){
            console.error("Erro ao notificar logout no servidor", err);
        }
        finally{
            localStorage.removeItem("token");
            queryClient.clear();
            navigate("/login");
        }
    
    }

    return(
        <div className="h-full w-full lg:w-80 bg-[#07101F] rounded-2xl border border-slate-800 flex flex-col justify-between p-8 items-center shadow-lg">
            <div className="flex flex-col items-center gap-4 mt-6">
                <Avatar>{initialLetter}</Avatar>
                
                <div className="text-center flex flex-col gap-1">
                    <h2 className="text-white text-xl font-medium">{userData?.fullName}</h2>
                    <span className="text-slate-400 text-sm">{userData?.email}</span>
                </div>
            </div>

            <div className="w-full h-[1px] bg-slate-800 my-4"></div>

            <button onClick={handleLogout} className="w-full py-3 px-4 bg-[#0A1128] hover:bg-red-950/20 text-red-400 border border-red-600 rounded-xl transition-colors font-medium text-sm cursor-pointer shadow-sm">
                Sair da conta
            </button>
            
        </div>
    );
}

export default AccountCard;