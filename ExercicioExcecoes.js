// Exercício 3 — Cadastro de Usuário
// Enunciado
// Crie um sistema simples de cadastro de usuário em
// JavaScript.
// O sistema deverá solicitar:
// ● Nome
// ● Email
// ● Senha
// O programa deverá validar:
// ● Nome não pode estar vazio
// ● Email deve conter @
// ● Senha deve ter no mínimo 6 caracteres

const prompt = require("readline-sync");

const nome = prompt.question(`Digite o seu nome: `);
const email = prompt.question(`Digite o seu email: `);
const senha = prompt.question(`Digite a sua senha: `, { hideEchoBack: true });

function validarCadastro(nome, email, senha) {
  try {
    if (nome.trim() === "") {
      throw new Error("O nome esta vazio.");
    }
    if (!email.includes("@")) {
      throw new Error("O email é invalido.");
    }
    if (senha.length < 8) {
      throw new Error("A senha deve possuir pelo menos 8 caracteres.");
    }

    console.log(`Cadastro realizado com sucesso!`);
  } catch (erro) {
    console.log(`Erro: ${erro.message}`);
  }
}

validarCadastro(nome, email, senha);

//O programa só ira trazer o primeiro erro caso multiplos erros aconteçam, mas para mostrar multiplos erros deve ser criado multiplos Try/Catch ou Array/Push para armazenar os erros e printalos no console depois.