package com.multicronos.app;

import android.content.Intent;
import android.net.Uri;
import android.database.Cursor;
import android.provider.DocumentsContract;
import android.provider.OpenableColumns;
import androidx.activity.result.ActivityResult;

import com.getcapacitor.*;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;

import org.json.JSONObject;
import java.io.*;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "SyncthingFolder")
public class SyncthingFolderPlugin extends Plugin {
        private Uri folderUri;

    @PluginMethod
    public void chooseFolder(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION
                | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
                | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
        startActivityForResult(call, intent, "chooseFolderResult");
    }

    @ActivityCallback
    private void chooseFolderResult(PluginCall call, ActivityResult result) {
        if (result.getResultCode() != android.app.Activity.RESULT_OK || result.getData() == null) {
            call.reject("Seleção cancelada");
            return;
        }
        Uri uri = result.getData().getData();
        if (uri == null) { call.reject("Pasta inválida"); return; }
        int flags = result.getData().getFlags()
                & (Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        getContext().getContentResolver().takePersistableUriPermission(uri, flags);
        folderUri = uri;
        getContext().getSharedPreferences("multicronos_sync", 0).edit()
                .putString("tree_uri", uri.toString()).apply();
        JSObject out = new JSObject();
        out.put("name", queryDisplayName(uri));
        call.resolve(out);
    }

    private Uri getFolderUri() {
        if (folderUri != null) return folderUri;
        String saved = getContext().getSharedPreferences("multicronos_sync", 0)
                .getString("tree_uri", null);
        if (saved != null) folderUri = Uri.parse(saved);
        return folderUri;
    }

    private String queryDisplayName(Uri uri) {
        try (Cursor c = getContext().getContentResolver().query(uri, null, null, null, null)) {
            if (c != null && c.moveToFirst()) {
                int i = c.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (i >= 0) return c.getString(i);
            }
        } catch (Exception ignored) {}
        return "Pasta Syncthing";
    }

    @PluginMethod
    public void writeBackup(PluginCall call) {
        Uri tree = getFolderUri();
        if (tree == null) { call.reject("Escolha uma pasta primeiro"); return; }
        String filename = call.getString("filename");
        if (filename == null || filename.isEmpty()) filename = "MultiCronos_backup.json";
        String content = call.getString("content");
        if (content == null) { call.reject("Conteúdo ausente"); return; }
        try {
            String documentId = DocumentsContract.getTreeDocumentId(tree);
            Uri parent = DocumentsContract.buildDocumentUriUsingTree(tree, documentId);
            Uri file = findFile(tree, filename);
            if (file == null) {
                file = DocumentsContract.createDocument(getContext().getContentResolver(), parent,
                        "application/json", filename);
            }
            if (file == null) throw new IOException("Não foi possível criar o arquivo");
            try (OutputStream out = getContext().getContentResolver().openOutputStream(file, "wt")) {
                if (out == null) throw new IOException("Não foi possível abrir o arquivo");
                out.write(content.getBytes(StandardCharsets.UTF_8));
                out.flush();
            }
            JSObject result = new JSObject(); result.put("ok", true); call.resolve(result);
        } catch (Exception e) { call.reject("Falha ao salvar backup", e); }
    }

    @PluginMethod
    public void readBackup(PluginCall call) {
        Uri tree = getFolderUri();
        if (tree == null) { call.reject("Escolha uma pasta primeiro"); return; }
        String filename = call.getString("filename");
        if (filename == null || filename.isEmpty()) filename = "MultiCronos_backup.json";
        try {
            Uri file = findFile(tree, filename);
            JSObject result = new JSObject();
            if (file == null) { result.put("content", JSONObject.NULL); call.resolve(result); return; }
            StringBuilder content = new StringBuilder();
            try (InputStream in = getContext().getContentResolver().openInputStream(file);
                 BufferedReader reader = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
                String line; while ((line = reader.readLine()) != null) content.append(line).append('\n');
            }
            result.put("content", content.toString()); call.resolve(result);
        } catch (Exception e) { call.reject("Falha ao ler backup", e); }
    }

    @PluginMethod
    public void exportBackup(PluginCall call) {
        String content = call.getString("content");
        if (content == null) { call.reject("Conteúdo ausente"); return; }
        String filename = call.getString("filename");
        if (filename == null || filename.isEmpty()) filename = "MultiCronos_backup.json";

        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, filename);
        startActivityForResult(call, intent, "exportBackupResult");
    }

    @ActivityCallback
    private void exportBackupResult(PluginCall call, ActivityResult result) {
        if (result.getResultCode() != android.app.Activity.RESULT_OK || result.getData() == null) {
            JSObject cancelled = new JSObject();
            cancelled.put("cancelled", true);
            call.resolve(cancelled);
            return;
        }
        Uri uri = result.getData().getData();
        if (uri == null) { call.reject("Arquivo inválido"); return; }
        String content = call.getString("content");
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) throw new IOException("Não foi possível abrir o arquivo");
            out.write(content.getBytes(StandardCharsets.UTF_8));
            out.flush();
            JSObject response = new JSObject();
            response.put("cancelled", false);
            call.resolve(response);
        } catch (Exception e) {
            call.reject("Falha ao exportar backup", e);
        }
    }

    @PluginMethod
    public void importBackup(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        startActivityForResult(call, intent, "importBackupResult");
    }

    @ActivityCallback
    private void importBackupResult(PluginCall call, ActivityResult result) {
        if (result.getResultCode() != android.app.Activity.RESULT_OK || result.getData() == null) {
            JSObject cancelled = new JSObject();
            cancelled.put("cancelled", true);
            call.resolve(cancelled);
            return;
        }
        Uri uri = result.getData().getData();
        if (uri == null) { call.reject("Arquivo inválido"); return; }
        try (InputStream in = getContext().getContentResolver().openInputStream(uri);
             ByteArrayOutputStream bytes = new ByteArrayOutputStream()) {
            if (in == null) throw new IOException("Não foi possível abrir o arquivo");
            byte[] buffer = new byte[8192];
            int count;
            while ((count = in.read(buffer)) != -1) bytes.write(buffer, 0, count);
            JSObject response = new JSObject();
            response.put("cancelled", false);
            response.put("content", bytes.toString(StandardCharsets.UTF_8.name()));
            call.resolve(response);
        } catch (Exception e) {
            call.reject("Falha ao importar backup", e);
        }
    }

    private Uri findFile(Uri tree, String name) throws Exception {
        String treeId = DocumentsContract.getTreeDocumentId(tree);
        Uri children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, treeId);
        try (Cursor c = getContext().getContentResolver().query(children,
                new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                        DocumentsContract.Document.COLUMN_DISPLAY_NAME},
                null, null, null)) {
            if (c == null) return null;
            while (c.moveToNext()) {
                if (name.equals(c.getString(1))) {
                    return DocumentsContract.buildDocumentUriUsingTree(tree, c.getString(0));
                }
            }
        }
        return null;
    }
}
