import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const CLIENTES_URL = `${API_BASE_URL}/api/clientes`;

class ClienteService {

    getAllClientes() {
        return axios.get(CLIENTES_URL);
    }

    createCliente(cliente) {
        return axios.post(CLIENTES_URL, cliente);
    }

    getClienteById(id) {
        return axios.get(CLIENTES_URL + '/' + id);
    }

    updateCliente(id, cliente) {
        return axios.put(CLIENTES_URL + '/' + id, cliente);
    }

    deleteCliente(id) {
        return axios.delete(CLIENTES_URL + '/' + id);
    }
}
export default new ClienteService();