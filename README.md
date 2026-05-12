# Atividade: Lista de Compras Mobile
**Aluno:** Nathália Paluch Sampaio
**Disciplina:** Desenvolvimento de Aplicações Móveis

## Descrição
Aplicativo desenvolvido em React Native (Expo) para gerenciamento de itens de compras. O projeto inclui cadastro com categorias, listagem otimizada, contadores de status e persistência de dados local.

## Guia de Execução 
Caso você clone este projeto, siga estes comandos no terminal do VS Code:

### 1. Instalar dependências base
```bash
npm install
```
2. Atualizar o SDK do Expo (para compatibilidade com SDK 55)
```Bash
npx expo install expo@^55.0.0
npx expo install --fix
```
3. Instalar bibliotecas de persistência e interface
```Bash
npx expo install @react-native-async-storage/async-storage @react-native-picker/picker
```
4. Iniciar o projeto limpando o cache
```Bash
npx expo start -c
```
### Como rodar no Android Studio
Certifique-se de que o Android Studio está aberto e o seu emulador (AVD) está ligado.

Com o servidor do Expo rodando , pressione a tecla **a** no terminal do VS Code.