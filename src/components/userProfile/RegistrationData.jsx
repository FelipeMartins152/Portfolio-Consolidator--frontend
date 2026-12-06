import { useQuery } from "@tanstack/react-query";
import FetchUserProfile from "../../hooks/FetchUserProfile";

function RegistrationData(){
    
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

    const fullName = userData?.fullName?.toUpperCase() || "?";
    const phone = userData?.phone?.toUpperCase() || "?";


    return(
        
        <div className="w-full bg-[#07101F] rounded-2xl border border-slate-800 p-6 flex flex-col gap-5 shadow-lg">
            <h3 className="text-white text-lg font-medium">Dados cadastrais</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#0A1128] border border-slate-800 rounded-xl p-4 flex flex-col gap-1">
                    <span className="text-slate-400 text-xs font-normal">Nome completo</span>
                    <span className="text-white text-base font-semibold">{fullName}</span>
                </div>

                <div className="bg-[#0A1128] border border-slate-800 rounded-xl p-4 flex flex-col gap-1">
                    <span className="text-slate-400 text-xs font-normal">Telefone</span>
                    <span className="text-white text-base font-semibold">{phone}</span>
                </div>

                <div className="bg-[#0A1128] border border-slate-800 rounded-xl p-4 flex flex-col gap-1">
                    <span className="text-slate-400 text-xs font-normal">Perfil de investidor</span>
                    <span className="text-white text-base font-semibold">Disponível em breve</span>
                </div>
            </div>
        </div>
    );
}

export default RegistrationData;