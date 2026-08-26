import axios from "axios";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../contexts/AuthContext";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategorias from "../cardcategorias/CardCategorias";
import { toast } from "react-toastify";
import { SyncLoader } from "react-spinners";

function ListarCategorias() {

	const navigate = useNavigate();

	const [isLoading, setIsLoading] = useState<boolean>(false);

	const [categorias, setCategorias] = useState<Categoria[]>([]);

	const { usuario, handleLogout } = useContext(AuthContext);

	const token = usuario.token;

	// UseEffect responsável para monitorar o token
	useEffect(() => {
		if (token === '') {
			toast.error('Você precisa estar logado!');
			navigate('/');
		}
	}, [token]);

	// useEffect responsável por executar a função buscarCategorias
	useEffect(() => {
		buscarCategorias();
	}, []);

	// Função responsavel por buscar todas as categorias do backend (api)
	async function buscarCategorias() {
		try {
			setIsLoading(true);

			await buscar('/categorias', setCategorias, {
				headers: { Authorization: token }
			})
		} catch (error) {
			if (axios.isAxiosError(error) && error.response?.status === 401) {
				toast.error(`Erro ao consultar as categorias: ${error.response.status}`);
				handleLogout();
			}
		} finally {
			setIsLoading(false);
		}
	}

	return (

		<div className="bg-purple-50 min-h-screen w-full">
			<>
				{isLoading && (
					<SyncLoader
						color="#312e81"
						size={32}
					/>
				)}

				<div className="flex justify-center w-full overflow-x-hidden">
					<div className="box-border w-full px-4 py-4 mt-8 mb-4 max-w-8xl sm:px-6 md:px-8 lg:px-12 md:py-6">
						{(!isLoading && categorias.length === 0) && (
							<span className="text-3xl text-center my-8">
								Nenhuma Categoria foi encontrada!
							</span>
						)}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6 mb-4 md:mb-0">
							{
								categorias.map((categoria) => (
									<CardCategorias key={categoria.id} categoria={categoria} />
								))
							}

						</div>
					</div>
				</div>
			</>
		</div>
	)
}

export default ListarCategorias
