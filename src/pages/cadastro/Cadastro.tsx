import axios from "axios";
import dayjs from "dayjs";
import { useState, useEffect, type SyntheticEvent, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type Usuario from "../../models/Usuario";
import { cadastrarUsuario } from "../../services/Service";
import { ClipLoader } from "react-spinners";


function Cadastro() {

	// Const que utiliza o hook useNavigate, com ela conseguimos redirecionar o usuário para outras páginas da aplicação.
	const navigate = useNavigate();

	// Utiliza o hook useState. Esse estado controla a exibição do loader. 
	const [isLoading, setIsLoading] = useState<boolean>(false);

	// Estado confirmar senha,que guarda o texto digitado no campo Confirmar Senha do form.
	const [confirmarSenha, setConfirmarSenha] = useState<string>("");

	// Estado usuario, que guarda todas as informações digitadas no form e será enviado ao backend.
	const [usuario, setUsuario] = useState<Usuario>({
		id: 0,
		nome: '',
		usuario: '',
		senha: '',
		foto: '',
		dataNascimento: ''
	})

	// Tratar do efeito colateral do sucesso do cadastro(redirecionar para a página de login)
	useEffect(() => {
		if (usuario.id !== 0) {
			retornar();
		}
	}, [usuario])

	// Atualiza o estado do usuário conforme o usuário digita nos campos do forms.
	function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
		setUsuario({
			...usuario,
			[e.target.name]: e.target.value
		})
	}

	// Função que atualiza o estado confirmarSenha sempre que o usuário digitar no campo de confirmação.
	function handleConfirmarSenha(e: ChangeEvent<HTMLInputElement>) {
		setConfirmarSenha(e.target.value)
	}


	// Gerencia todo o processo de cadastro de novo usuário
	async function cadastrarNovoUsuario(e: SyntheticEvent<HTMLFormElement>) {

		// Impede o envio automático do formulário
		e.preventDefault();

		// Verificação de idade
		if(!usuario.dataNascimento) {
			toast.error("Informe sua data de nascimento!")
			return
		}

		const nascimento = dayjs(usuario.dataNascimento)
		const idade = dayjs().diff(nascimento, "year")

		if(idade < 18) {
			toast.error("Para acessar esse site, você deve ter mais de 18 anos!")
			return;
		}
	

		// Validação da senha digitada
		if (confirmarSenha !== usuario.senha || usuario.senha.length < 8) {
			toast.error("Senhas não conferem e/ou possuem menos que 8 caracteres.")
			setUsuario({ ...usuario, senha: '' });
			setConfirmarSenha('');
			return;
		}

		setIsLoading(true);

		// Envio da requisição
		try {
			await cadastrarUsuario(`/usuarios/cadastrar`, usuario, setUsuario)
			toast.success("Usuário cadastrado com sucesso!")

		} catch (error) {
			if (axios.isAxiosError(error) && error.response) {
				toast.error(`Erro ao cadastrar o usuário: ${error.response.status}`);
			} else {
				toast.error("Erro ao cadastrar o usuário! Verifique a conexão com a API.");
			}
		} finally {
			setIsLoading(false);
		}
	}

	// Função que redireciona para a página de Login.
	function retornar() {
		navigate('/')
	}

	return (
		<>
			<div className="bg-purple-50 grid grid-cols-1 lg:grid-cols-2 min-h-screen place-items-center font-bold">
				<div
					className="bg-[url('https://ik.imagekit.io/vzr6ryejm/games/fundo_03.jpg?updatedAt=1714988179386')] lg:block hidden bg-no-repeat 
                    w-full min-h-screen bg-cover bg-center"
				></div>
				<form
					className="flex justify-center items-center flex-col w-full max-w-md px-6 sm:px-8 py-10 lg:py-3 gap-3"
					onSubmit={cadastrarNovoUsuario}
				>
					<h2 className="font-[Fredoka] text-purple-400 text-3xl sm:text-4xl lg:text-5xl text-center">Cadastrar</h2>

					<div className="flex flex-col w-full">
						<label htmlFor="nome">Nome</label>
						<input
							type="text"
							id="nome"
							name="nome"
							placeholder="Nome"
							className="border-2 border-slate-700 rounded p-2 w-full"
							required
							value={usuario.nome}
							onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
						/>
					</div>

					<div className="flex flex-col w-full">
						<label htmlFor="usuario">Usuario</label>
						<input
							type="email"
							id="usuario"
							name="usuario"
							placeholder="Usuario"
							className="border-2 border-slate-700 rounded p-2 w-full"
							required
							value={usuario.usuario}
							onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
						/>
					</div>

					<div className="flex flex-col w-full">
						<label htmlFor="foto">
							Foto (URL){" "}
							<span className="text-slate-400 font-normal">opcional</span>
						</label>
						<input
							id="foto"
							name="foto"
							type="text"
							className="border-2 border-slate-700 rounded p-2 w-full"
							placeholder="https://..."
							value={usuario.foto}
							onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
						/>
					</div>

					<div className="flex flex-col w-full">
						<label htmlFor="dataNascimento">Data de Nascimento</label>
						<input
							type="date"
							id="dataNascimento"
							name="dataNascimento"
							className="border-2 border-slate-700 rounded p-2 w-full"
							required
							value={usuario.dataNascimento}
							onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
						/>
					</div>

					<div className="flex flex-col w-full">
						<label htmlFor="senha">Senha</label>
						<input
							type="password"
							id="senha"
							name="senha"
							placeholder="Senha"
							className="border-2 border-slate-700 rounded p-2 w-full"
							required
							value={usuario.senha}
							onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
						/>
					</div>

					<div className="flex flex-col w-full">
						<label htmlFor="confirmarSenha">Confirmar Senha</label>
						<input
							type="password"
							id="confirmarSenha"
							name="confirmarSenha"
							placeholder="Confirmar Senha"
							className="border-2 border-slate-700 rounded p-2 w-full"
							value={confirmarSenha}
							onChange={(e: ChangeEvent<HTMLInputElement>) => handleConfirmarSenha(e)}
						/>
					</div>

					<div className="flex flex-col sm:flex-row justify-around w-full gap-3 sm:gap-8">
						<button
							type="button"
							className="rounded text-white bg-red-400 hover:bg-red-700 w-full sm:w-1/2 py-2"
							onClick={retornar}
						>
							Cancelar
						</button>
						<button
							type="submit"
							className="rounded text-white bg-teal-500 hover:bg-teal-700 w-full sm:w-1/2 py-2 flex justify-center"
						>
							{
								isLoading ? (
									<ClipLoader
										color="#ffffff"
										size={24}
									/>
								) : (
									<span>Cadastrar</span>
								)
							}
						</button>
					</div>
				</form>
			</div>
		</>
	)
}

export default Cadastro
