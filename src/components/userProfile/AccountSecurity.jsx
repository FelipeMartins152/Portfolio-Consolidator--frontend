import { useState } from "react";
import TwoFactorsTrue from "./TwoFactorsTrue";
import TwoFactorsFalse from "./TwoFactorsFalse";
import { ArrowRight } from "lucide-react";
import ChangePasswordModal from "./ChangePasswordModal";

function AccountSecurity(){
    const [twoFactors, setTwoFactors] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    return(
        <div className="w-full bg-[#07101F] rounded-2xl border border-slate-800 p-6 flex flex-col gap-5 shadow-lg">
            <h3 className="text-white text-lg font-medium">Segurança da conta</h3>

                {twoFactors ? <TwoFactorsTrue onClick={() => setTwoFactors(!twoFactors)}/> : <TwoFactorsFalse onClick={() => setTwoFactors(!twoFactors)}/>}
            
            <button
                type="button"
                onClick={() => setShowPasswordModal(true)}
                className="w-full flex items-center justify-between p-4 bg-[#0A1128] hover:bg-[#101B3B] border border-slate-800 rounded-xl transition-colors cursor-pointer group text-left"
            >
                <span className="text-white text-sm font-medium">Alterar senha</span>
                <ArrowRight size={18} className="text-slate-400 group-hover:text-white transition-colors" />
            </button>

            {showPasswordModal && <ChangePasswordModal onClose={() => setShowPasswordModal(false)} />}
        </div>
    );
}

export default AccountSecurity;