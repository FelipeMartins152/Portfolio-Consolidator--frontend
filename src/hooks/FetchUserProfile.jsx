import axios from "axios";

const API_URL = "http://localhost:8080/user"

async function FetchUserProfile(){
    try{
        const token = localStorage.getItem("token");

        const response = await axios.get(API_URL,{
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return response.data;
    }catch(error){
        console.error("Erro ao buscar dados do usuário", error);
        throw error;
    }
    
}

export default FetchUserProfile;