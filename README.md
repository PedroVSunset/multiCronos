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

## Syncthing

O Syncthing continua sendo um aplicativo separado. Instale e configure-o normalmente. No MultiCronos, escolha a pasta compartilhada pelo seletor do Android. O aplicativo acessa essa pasta usando a permissão concedida pelo seletor do sistema.

O arquivo de intercâmbio é `MultiCronos_backup.json`. A sincronização é manual: exporte/grave no aparelho de origem e importe no outro aparelho. Evite editar o mesmo backup simultaneamente em dois aparelhos.

## Observações

- O APK gerado pelo workflow é um APK de depuração (`debug`), adequado para instalação e testes.
- Este projeto não contém credenciais nem chaves de assinatura de release.
- O workflow é executado no GitHub Actions; nenhum Android Studio é necessário no Chromebook.
