import * as vscode from 'vscode';
import { SidebarProvider } from './SidebarProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "pikachu-code" is now active!');

    const sidebarProvider = new SidebarProvider(context);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            "pikachu-code.sidebarView",
            sidebarProvider
        )
    );

    context.subscriptions.push(
        vscode.commands.registerCommand("pikachu-code.toggleSidebar", () => {
            vscode.commands.executeCommand("pikachu-code.sidebarView.focus");
        })
    );


}

export function deactivate() { }
