# MultiCronos Android

Projeto Capacitor baseado na interface refinada aprovada, com plugin Android para escolher uma pasta compartilhada pelo Syncthing e ler/gravar `MultiCronos_backup.json`.

## Compilar pelo GitHub Actions

1. Crie um repositório no GitHub.
2. Extraia o conteúdo deste ZIP e envie **todos os arquivos e pastas** para a raiz do repositório.
3. Abra a aba **Actions** do repositório.
4. Se necessário, habilite GitHub Actions.
5. O workflow **Build MultiCronos APK** será executado ao enviar commits para `main`/`master`. Também pode iniciar manualmente em **Actions > Build MultiCronos APK > Run workflow**.
6. Quando terminar, abra a execução e baixe o artefato **MultiCronos-debug-apk** na seção Artifacts.
7. Dentro do ZIP do artefato estará `app-debug.apk`.

## O que o workflow faz

- Instala Node.js e Java.
- Configura Android SDK.
- Instala as dependências do Capacitor.
- Gera a estrutura Android.
- Copia e registra o plugin nativo `SyncthingFolderPlugin`.
- Compila o APK de depuração e publica como Artifact.

## Histórico local e Syncthing

Em **Ajustes**, escolha a pasta `MultiCronos` no armazenamento interno do Android. O app mantém os dados localmente e grava `MultiCronos_backup.json` quando você escolhe Exportar ou Criar backup. O Android exige que o acesso seja concedido pelo seletor do sistema; se a pasta ainda não existir, crie-a no gerenciador de arquivos antes de selecioná-la. A versão web não pode gravar diretamente no armazenamento do aparelho.

O Syncthing continua sendo um aplicativo separado. Para sincronizar entre aparelhos, selecione a pasta compartilhada pelo Syncthing e use os botões de importar/exportar backup (`MultiCronos_backup.json`). A sincronização do arquivo é feita pelo Syncthing; no MultiCronos, use Exportar/Importar para enviar ou receber o JSON. Evite editar o mesmo backup simultaneamente em dois aparelhos.

## Observações

- O APK gerado pelo workflow é um APK de depuração (`debug`), adequado para instalação e testes.
- Este projeto não contém credenciais nem chaves de assinatura de release.
- O workflow é executado no GitHub Actions; nenhum Android Studio é necessário no Chromebook.
