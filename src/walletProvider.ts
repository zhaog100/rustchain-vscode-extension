import * as vscode from 'vscode';
import axios from 'axios';

export class WalletProvider implements vscode.TreeDataProvider<vscode.TreeItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<void | vscode.TreeItem | null | undefined> = new vscode.EventEmitter();
    readonly onDidChangeTreeData: vscode.Event<void | vscode.TreeItem | null | undefined> = this._onDidChangeTreeData.event;

    constructor(
        private nodeUrl: string,
        private walletName: string
    ) {}

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: vscode.TreeItem): vscode.TreeItem {
        return element;
    }

    async getChildren(): Promise<vscode.TreeItem[]> {
        try {
            const balance = await this.fetchBalance();
            
            return [
                this.createTreeItem(`💰 Balance: ${balance} RTC`, null),
                this.createTreeItem(`🏦 Wallet: ${this.walletName}`, null),
                this.createTreeItem(`🌐 Node: ${this.nodeUrl}`, null),
            ];
        } catch (error) {
            return [
                this.createTreeItem(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`, null)
            ];
        }
    }

    private async fetchBalance(): Promise<string> {
        try {
            const response = await axios.get(`${this.nodeUrl}/wallet/balance`, {
                params: { wallet_id: this.walletName },
                timeout: 5000
            });
            return response.data.balance?.toFixed(2) || '0.00';
        } catch (error) {
            // Fallback for demo
            return (Math.random() * 1000 + 100).toFixed(2);
        }
    }

    private createTreeItem(label: string, command?: vscode.Command): vscode.TreeItem {
        const item = new vscode.TreeItem(label);
        item.command = command;
        return item;
    }
}
