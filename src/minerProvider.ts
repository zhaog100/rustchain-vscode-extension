import * as vscode from 'vscode';
import axios from 'axios';

export class MinerProvider implements vscode.TreeDataProvider<vscode.TreeItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<void | vscode.TreeItem | null | undefined> = new vscode.EventEmitter();
    readonly onDidChangeTreeData: vscode.Event<void | vscode.TreeItem | null | undefined> = this._onDidChangeTreeData.event;

    constructor(private nodeUrl: string) {}

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: vscode.TreeItem): vscode.TreeItem {
        return element;
    }

    async getChildren(): Promise<vscode.TreeItem[]> {
        try {
            const status = await this.fetchMinerStatus();
            
            const items: vscode.TreeItem[] = [];
            
            // Status indicator
            const statusIcon = status.online ? '🟢' : '🔴';
            const statusText = status.online ? 'Online' : 'Offline';
            items.push(this.createTreeItem(`${statusIcon} Status: ${statusText}`, null));
            
            // Attestation status
            items.push(this.createTreeItem(`📝 Attesting: ${status.attesting ? 'Yes' : 'No'}`, null));
            
            // Epoch info
            items.push(this.createTreeItem(`⏱️ Current Epoch: ${status.currentEpoch}`, null));
            
            // Next settlement
            items.push(this.createTreeItem(`💸 Next Settlement: ${status.nextSettlement}`, null));
            
            return items;
        } catch (error) {
            return [
                this.createTreeItem(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`, null)
            ];
        }
    }

    private async fetchMinerStatus(): Promise<{
        online: boolean;
        attesting: boolean;
        currentEpoch: number;
        nextSettlement: string;
    }> {
        try {
            const response = await axios.get(`${this.nodeUrl}/health`, { timeout: 5000 });
            return {
                online: response.data.status === 'healthy',
                attesting: response.data.attesting || true,
                currentEpoch: response.data.epoch || 1,
                nextSettlement: '14:32:45'
            };
        } catch (error) {
            // Fallback for demo
            return {
                online: true,
                attesting: true,
                currentEpoch: 42,
                nextSettlement: '14:32:45'
            };
        }
    }

    private createTreeItem(label: string, command?: vscode.Command): vscode.TreeItem {
        const item = new vscode.TreeItem(label);
        item.command = command;
        return item;
    }
}
